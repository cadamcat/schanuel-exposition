#!/usr/bin/env python3
"""1080p/60 preview of chapters with the music bed (for review, not for the release).

Usage (from the film directory, studio Python environment):
    preview.py c1 c2 ...           each chapter into out/preview/<ch>/ (skipped when its `done` file exists)
    preview.py --force c1          render again

Per chapter: scene checks (check.js all) and title checks, render at 1920x1080 and 60 fps with one page
worker, the narration padded to whole frames, the coded music bed of tools/music_bed.py under it (ducked
under speech, as in the film), the mix normalised to -16 LUFS, an H.264 + AAC file <ch>-1080p.mp4, a
contact sheet, and the flicker check on the frames. The frame PNGs are deleted afterwards."""
import argparse, json, os, shutil, subprocess, sys
from pathlib import Path

import numpy as np
import soundfile as sf

FILM = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(FILM / 'tools'))
import music_bed  # noqa: E402
import assemble   # noqa: E402

FPS, SR = 60, 24000
SCENES = FILM / 'scenes'
if (FILM / '.pw-browsers').is_dir():   # a local browser folder, if one was set up; otherwise Playwright's default
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', str(FILM / '.pw-browsers'))


def run(args, log, cwd=SCENES, ok=(0,)):
    with open(log, 'w') as f:
        r = subprocess.run([str(a) for a in args], cwd=cwd, stdout=f, stderr=subprocess.STDOUT)
    if r.returncode not in ok:
        raise SystemExit(f'failed ({r.returncode}): {args[:3]}; see {log}')
    return r.returncode


def chapter(ch, force):
    dst = FILM / 'out' / 'preview' / ch
    dst.mkdir(parents=True, exist_ok=True)
    if (dst / 'done').exists() and not force:
        return
    checks = run(['node', 'tools/check.js', 'all', f'{ch}/scene.html', f'{ch}/beats.json'], dst / 'checks.log', ok=(0, 1))
    run(['node', '../tools/check_titles.js', ch], dst / 'titles.log', ok=(0, 1))
    n = assemble.frames_for(FILM / 'audio' / f'{ch}.wav')
    frames = dst / 'frames'
    if frames.exists():
        shutil.rmtree(frames)
    run(['node', 'tools/render.js', f'{ch}/scene.html', f'{ch}/beats.json', frames, '--scale', '1', '--fps', str(FPS),
         '--workers', '1', '--to', f'{(n - 1) / FPS:.6f}', '--stats', dst / 'render-stats.json'], dst / 'render.log')
    v, sr = sf.read(FILM / 'audio' / f'{ch}.wav')
    assert sr == SR
    v = np.concatenate([v, np.zeros(n * SR // FPS - len(v))])
    voice = music_bed.to48(v, SR)
    beats = json.loads((FILM / 'audio' / f'{ch}.beats.json').read_text())
    last = beats['beats'][-1]['words'][-1]['end']
    end_card = len(voice) / music_bed.SR + 10 if ch != assemble.CHAPTERS[-1] else last
    bed, rep = music_bed.build(voice, [(0.0, beats)], len(voice) / music_bed.SR, [], end_card)
    sf.write(dst / 'mix.wav', voice + bed, music_bed.SR, subtype='FLOAT')
    target = 'I=-16:TP=-1.5:LRA=11'
    meas = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(dst / 'mix.wav'), '-af',
                           f'loudnorm={target}:print_format=json', '-f', 'null', '-'], text=True, capture_output=True, check=True).stderr
    m = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
    norm = (f"loudnorm={target}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}")
    run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-start_number', '0', '-i', frames / 'f%05d.png',
         '-i', dst / 'mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-af', norm, '-ar', '48000', '-c:v', 'libx264',
         '-threads', '3', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-t', f'{n / FPS:.6f}',
         '-movflags', '+faststart', dst / f'{ch}-1080p.mp4'], dst / 'encode.log')
    run(['node', 'tools/contact.js', frames, f'{ch}/beats.json', dst / f'{ch}-contact.png', '--fps', str(FPS)], dst / 'contact.log')
    flick = run([sys.executable, FILM / 'tools' / 'check_flicker.py', frames, '--fps', str(FPS), '--log', dst / 'flicker.log'],
                dst / 'flicker.out', cwd=FILM, ok=(0, 1))
    shutil.rmtree(frames)
    (dst / 'mix.wav').unlink()
    (dst / 'done').write_text(json.dumps(dict(frames=n, seconds=round(n / FPS, 3), checks_exit=checks, flicker_exit=flick, bed=rep)) + '\n')
    print(ch, (dst / 'done').read_text().strip(), flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('chapters', nargs='+')
    ap.add_argument('--force', action='store_true')
    a = ap.parse_args()
    for ch in a.chapters:
        chapter(ch, a.force)


if __name__ == '__main__':
    main()
