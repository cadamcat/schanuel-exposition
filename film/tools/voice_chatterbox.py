#!/usr/bin/env python3
"""Narration with Chatterbox (Resemble AI, MIT licence), default voice, exaggeration 0.35, cfg_weight 0.4 ("calm").

The voice is synthesized elsewhere from a request file; this tool never runs the model and makes no network call.

    python tools/voice_chatterbox.py request          # audio/voice-request.json + audio/VOICE-REQUEST-READY
    python tools/voice_chatterbox.py build [--chapters c1,c2]   # chapter audio and beats from the returned files

A passage of the script (narrate.parse_script) is sent as paragraphs of sentences, in spoken form: numbers are written
out as they are to be read (SPOKEN); everything else is the script's text. The return for a passage key is
audio/chatterbox/<key>.wav (mono, with the lead, the gaps between sentences and paragraphs, and the tail asked for) and
audio/chatterbox/<key>.words.json ({"words": [{word, start, end}]}, absolute times from a word-level forced
transcription). speech() and transcribe() read those two files; the word times of the spoken form are mapped back onto
the written words of the script, which the scenes and subtitles use. Everything else (beat cuts at the voice's pauses,
need() silences, the beats.json format) is narrate.build_chapter, through narrate.synth replaced by synth() below."""
import argparse, hashlib, json, re, subprocess, sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import narrate  # noqa: E402

VOICE_ID = 'chatterbox-calm'
MODEL_ID = 'chatterbox (Resemble AI, MIT)'
LEAD, SENT_GAP, PARA_GAP, TAIL = 0.25, 0.45, 0.8, 0.3
BACK = Path(__import__('os').environ.get('VOICE_RETURN_DIR', str(narrate.AUDIO / 'chatterbox')))
REQUEST = narrate.AUDIO / 'voice-request.json'

# written token (without trailing punctuation) -> spoken words
SPOKEN = {
    '0': 'zero', '1': 'one', '2': 'two', '3': 'three',
    '1.1': 'one point one', '1.5': 'one point five', '3.1': 'three point one', '3.2': 'three point two',
    '12': 'the twelfth of', '1960s': 'nineteen-sixties', '1966': 'nineteen sixty-six', '2026': 'twenty twenty-six',
    '316100': 'three one six one zero zero',
}
_TOKEN = re.compile(r'^(.*?)([,.?:;!]*)$')
# Re-generated sentences. Two first-round sentences were generated again, one per passage, and the returned take
# replaces the first-round sentence inside its passage: "e and pi" (heard as "e in pi" in the first round) and
# "Laurent" (respelled for the voice only; the script and subtitles keep the written name).
# (written sentence, folder of the returned audio, tag, text sent to the voice)
REDO = [
    ("Thus the bound forces e and pi to be algebraically independent.", 'chatterbox-2', 'redo',
     "Thus the bound forces e and pi to be algebraically independent."),
    ("In Laurent series, for f equal to X to the m times a unit, X times f prime over f has constant coefficient m.",
     'chatterbox-3', 'redo3',
     "In Lor-on series, for f equal to X to the m times a unit, X times f prime over f has constant coefficient m."),
]


def spoken_tokens(tok):
    core, punct = _TOKEN.match(tok).groups()
    parts = SPOKEN.get(core, core).split()
    parts[-1] += punct
    return parts


def sentences(text):
    return [s for s in re.split(r'(?<=[.?!])\s+', text.strip()) if s]


def spoken(sentence):
    return ' '.join(w for t in sentence.split() for w in spoken_tokens(t))


def redo_key(tag, sent):
    return hashlib.sha256(json.dumps([tag, VOICE_ID, LEAD, TAIL, sent], ensure_ascii=False).encode()).hexdigest()[:24]


REDO_BY_SENTENCE = {w: (folder, redo_key(tag, sent)) for w, folder, tag, sent in REDO}


def _sentence_counts(key):
    """words.json entries per sentence of a first-round passage, from the voice report (same order)."""
    rep = json.loads((narrate.AUDIO / 'voice-report-1.json').read_text())   # first-round report, copied on arrival
    return [len(e['heard'].split()) for e in rep if e['key'] == key]


def _splice(x, words, a, b, y, v):
    """Replace words[a:b] (one sentence) of passage audio x by sentence audio y with words v; keep the pauses."""
    SR = narrate.SR
    s0, s1 = words[a]['start'], words[b - 1]['end']
    prev_end = words[a - 1]['end'] if a > 0 else 0.0
    next_start = words[b]['start'] if b < len(words) else len(x) / SR
    pre, post = min(0.15, (s0 - prev_end) / 2), min(0.15, (next_start - s1) / 2)
    lo, hi = int(round((s0 - pre) * SR)), int(round((s1 + post) * SR))
    n0, n1 = v[0]['start'], v[-1]['end']
    ya, yb = int(round((n0 - pre) * SR)), int(round((n1 + post) * SR))
    seg = np.concatenate([np.zeros(max(0, -ya), np.float32), y[max(0, ya):yb], np.zeros(max(0, yb - len(y)), np.float32)])
    shift_new = (lo - ya) / SR
    delta = (len(seg) - (hi - lo)) / SR
    nv = [dict(word=w['word'], start=round(w['start'] + shift_new, 3), end=round(w['end'] + shift_new, 3)) for w in v]
    after = [dict(w, start=round(w['start'] + delta, 3), end=round(w['end'] + delta, 3)) for w in words[b:]]
    return np.concatenate([x[:lo], seg, x[hi:]]), words[:a] + nv + after


def request_passage(p):
    paragraphs = [[spoken(s) for b in para for s in sentences(b['text'])] for para in p['paragraphs']]
    key = hashlib.sha256(json.dumps([VOICE_ID, LEAD, SENT_GAP, PARA_GAP, TAIL, paragraphs],
                                    ensure_ascii=False).encode()).hexdigest()[:24]
    return dict(key=key, id=p['id'], paragraphs=paragraphs)


def _read(path):
    if not path.exists():
        raise SystemExit(f"no audio returned yet ({path.name})")
    x, sr = sf.read(path, dtype='float32', always_2d=True)
    x = x.mean(axis=1)
    if sr != narrate.SR:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(narrate.SR), '-f', 'f32le', '-'],
                             capture_output=True, check=True).stdout
        x = np.frombuffer(raw, dtype='<f4').copy()
    return x


def transcribe(key, folder=None):
    return json.loads(((folder or BACK) / f'{key}.words.json').read_text())['words']


def speech(p):
    """(key, samples, words): the returned audio of passage p (mono float32 at narrate.SR) and its heard words,
    with every returned second-round sentence spliced in place of the first-round one."""
    key = request_passage(p)['key']
    x, words = _read(BACK / f'{key}.wav'), transcribe(key)
    sents = [s for para in p['paragraphs'] for b in para for s in sentences(b['text'])]
    counts = _sentence_counts(key)
    assert len(counts) == len(sents) and sum(counts) == len(words), (p['id'], len(counts), len(sents))
    starts = np.cumsum([0] + counts)
    for j in reversed(range(len(sents))):
        if sents[j] in REDO_BY_SENTENCE:
            folder, rk = REDO_BY_SENTENCE[sents[j]]
            d = narrate.AUDIO / folder
            if (d / f'{rk}.wav').exists():
                x, words = _splice(x, words, int(starts[j]), int(starts[j + 1]), _read(d / f'{rk}.wav'), transcribe(rk, d))
    return key, x, words


def synth(p, instructions, takes, offline, report):
    key, x, heard = speech(p)
    written = narrate.passage_text(p).split()
    spans, flat = [], []
    for t in written:
        parts = spoken_tokens(t)
        spans.append((len(flat), len(flat) + len(parts)))
        flat += parts
    st, ratio, flags = narrate.align(flat, heard)
    times = [(st[a][0], st[b - 1][1]) for a, b in spans]
    n_sp = times[-1][1] - times[0][0]
    report.append(dict(passage=p['id'], take=0, words=len(written), seconds=round(len(x) / narrate.SR, 2),
                       wpm=round(60 * len(written) / n_sp), matched=round(ratio, 3), flags=flags, cache=key))
    return x, times


def write_request(name='voice-request.json', only=None):
    chapters = narrate.parse_script()
    passages = [request_passage(p) for ch in chapters for p in chapters[ch]]
    if only:
        passages = [q for q in passages if q['key'] in only or q['id'] in only]
    body = dict(voice=VOICE_ID, lead=LEAD, sent_gap=SENT_GAP, para_gap=PARA_GAP, tail=TAIL,
                passages=[dict(key=q['key'], paragraphs=q['paragraphs']) for q in passages])
    (narrate.AUDIO / name).write_text(json.dumps(body, indent=1, ensure_ascii=False) + '\n')
    # a key -> passage index for us (not part of the exchange format)
    (narrate.AUDIO / (Path(name).stem + '.index.json')).write_text(
        json.dumps({q['key']: q['id'] for q in passages}, indent=1) + '\n')
    n = sum(len(s) for q in passages for s in q['paragraphs'])
    print(f'{name}: {len(passages)} passages, {n} sentences')


def write_request_redo(name='voice-request-redo.json'):
    chapters = narrate.parse_script()
    have = {s for ch in chapters for p in chapters[ch] for para in p['paragraphs'] for b in para for s in sentences(b['text'])}
    assert all(w in have for w, *_ in REDO)
    body = dict(voice=VOICE_ID, lead=LEAD, sent_gap=SENT_GAP, para_gap=PARA_GAP, tail=TAIL,
                passages=[dict(key=redo_key(tag, sent), paragraphs=[[sent]]) for w, folder, tag, sent in REDO])
    (narrate.AUDIO / name).write_text(json.dumps(body, indent=1, ensure_ascii=False) + '\n')
    print(f'{name}: {len(REDO)} sentences')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('what', choices=['request', 'request-redo', 'build'])
    ap.add_argument('--chapters', default='')
    a = ap.parse_args()
    if a.what == 'request':
        write_request()
        (narrate.AUDIO / 'VOICE-REQUEST-READY').write_text('voice-request.json\n')
        return
    if a.what == 'request-redo':
        write_request_redo()
        return
    narrate.synth = synth
    narrate.VOICE = VOICE_ID
    narrate.TTS_MODEL = MODEL_ID
    chapters = narrate.parse_script()
    needs = narrate.scene_needs()
    report = []
    want = a.chapters.split(',') if a.chapters else list(chapters)
    for ch in want:
        narrate.build_chapter(ch, chapters[ch], '', {}, needs, True, report)
    (narrate.AUDIO / 'chatterbox-report.json').write_text(json.dumps(report, indent=1, ensure_ascii=False))
    for r in report:
        print(f"  {r['passage']}: {r['words']} words, {r['seconds']} s, {r['wpm']} wpm, matched {r['matched']}"
              + ''.join(f'\n      {k}: {v}' for k, v in r['flags']))


if __name__ == '__main__':
    main()
