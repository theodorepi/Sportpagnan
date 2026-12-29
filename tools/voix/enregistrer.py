# Fabrique voix/annonces.bin et voix/annonces.json à partir de la liste de mots.mjs (voix Piper « siwis », CC-BY 4.0).
# Usage : node tools/voix/mots.mjs > mots.txt ; python3 enregistrer.py mots.txt DOSSIER_VOIX DOSSIER_TRAVAIL [part total]
# Avec « part total » : enregistre une part de la liste. Sans : assemble. Demande sherpa-onnx 1.12, numpy et ffmpeg.
import hashlib, json, os, subprocess, sys, unicodedata
import numpy as np
mots, voix, work = sys.argv[1:4]
L = open(mots, encoding='utf8').read().split('\n')[:-1]
f = lambda t: f"{work}/{hashlib.sha1(t.encode()).hexdigest()[:16]}.mp3"
if len(sys.argv) > 4:
    import sherpa_onnx as S
    p, n = int(sys.argv[4]), int(sys.argv[5])
    tts = S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(vits=S.OfflineTtsVitsModelConfig(model=f'{voix}/fr_FR-siwis-medium.onnx', tokens=f'{voix}/tokens.txt', data_dir=f'{voix}/espeak-ng-data', noise_scale=.4, noise_scale_w=.5, length_scale=1.25), num_threads=1)))
    for t in L[p::n]:
        if os.path.exists(f(t)): continue
        r = tts.generate(t + '.'); a = np.array(r.samples, dtype=np.float32); sr = r.sample_rate
        w = sr // 100; e = np.array([np.sqrt((a[i:i + w] ** 2).mean()) for i in range(0, len(a) - w, w)]); k = np.where(e > .003)[0]
        a = a[max(0, k[0] - 4) * w:(k[-1] + 8) * w]                       # silences coupés
        loud = np.sqrt((a[np.abs(a) > .01] ** 2).mean()); a = a * min(.16 / loud, .97 / np.abs(a).max())   # même volume partout
        fade = sr // 200; a[:fade] *= np.linspace(0, 1, fade); a[-fade:] *= np.linspace(1, 0, fade)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '24k', f(t) + '.tmp.mp3'], input=a.astype(np.float32).tobytes(), check=True); os.rename(f(t) + '.tmp.mp3', f(t))
else:
    keys = open(mots + '.cles', encoding='utf8').read().split('\n')[:-1]; assert len(keys) == len(L)
    os.makedirs('voix', exist_ok=True); idx = []   # une liste : dans un objet, JavaScript ferait passer les clés « 1 », « 2 » en tête
    with open('voix/annonces.bin', 'wb') as out:
        for k, t in zip(keys, L): b = open(f(t), 'rb').read(); out.write(b); idx.append([k, len(b)])
    json.dump(idx, open('voix/annonces.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print(len(idx), 'morceaux', os.path.getsize('voix/annonces.bin') // 1024, 'Ko')
