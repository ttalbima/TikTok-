"""Vidéo longue : assemble les 12 chapitres de voix (bruts, sans retouche) avec un silence entre eux,
et calcule mots.json (mots affichés = texte de script.md, minutés sur la transcription de chaque chapitre).
Usage : python3 minutage.py   (depuis le dossier de la vidéo)"""
import json, re, subprocess, difflib, unicodedata
import numpy as np
from scipy.io import wavfile
SR = 48000
chap = json.load(open('audio-chapitres.json'))
script = open('script.md').read(); script = script[script.index('## ACCROCHE'):]
aff = [re.sub(r'\[[^\]]*\] ?', '', b).strip() for b in re.split(r'^## .*$', script, flags=re.M)[1:]]
assert len(aff) == len(chap) == 12
# silence avant chaque chapitre : 2,6 s avant un piège (carton), 1 s avant la mi-parcours, 1,2 s avant la fin
GAP = [0, 2.6, 2.6, 2.6, 2.6, 1.0, 2.6, 2.6, 2.6, 2.6, 2.6, 1.2]
def toks(t):
    out = []
    for w in t.split():
        if re.fullmatch(r'[?!:;»…]+', w) and out: out[-1] += w if w != '»' else ''   # ponctuation française détachée
        elif w == '«': continue
        else: out.append(w.replace('«', '').replace('»', ''))
    return [w for w in out if w]
norm = lambda w: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
def minuter(cible, source):
    # cible : mots (texte) ; source : [(mot, s, e)] ; rend [(s, e)] pour chaque mot cible
    a = [norm(w) for w in cible]; b = [norm(w[0]) for w in source]; res = [None] * len(a)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1): res[i1 + k] = (source[j1 + k][1], source[j1 + k][2])
        elif tag == 'replace' or (tag == 'delete'):
            if j2 > j1:   # répartit les mots source sur les mots cible
                n, m = i2 - i1, j2 - j1
                for k in range(n):
                    ja, jb = j1 + (k * m) // n, j1 + max((k * m) // n, ((k + 1) * m) // n - 1)
                    res[i1 + k] = (source[ja][1], source[min(jb, j2 - 1)][2])
    # mots sans équivalent : entre le voisin d'avant et celui d'après
    for i in range(len(res)):
        if res[i] is None:
            p = next((res[k][1] for k in range(i - 1, -1, -1) if res[k]), 0.0)
            n = next((res[k][0] for k in range(i + 1, len(res)) if res[k]), p + .2)
            res[i] = (p, max(p + .05, n))
    return res
pcm, mots, t0, rapport = [], [], 0.0, []
for i, c in enumerate(chap):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'audio/chapitre-{i:02d}.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.int16)
    t0 += GAP[i]; pcm.append(np.zeros(int(GAP[i] * SR), np.int16)); pcm.append(x)
    wh = [(w['w'], w['s'], w['e']) for w in json.load(open(f'audio/mots-chapitre-{i:02d}.json'))]
    dit = toks(re.sub(r'\[[^\]]*\] ?', '', c['texte']))
    tdit = minuter(dit, wh)
    src2 = [(w, s, e) for w, (s, e) in zip(dit, tdit)]
    ecrit = toks(aff[i]); tec = minuter(ecrit, src2)
    nb = sum(1 for a_, b_ in zip([norm(w) for w in dit], [norm(w[0]) for w in wh]) if a_ == b_)
    rapport.append((c['titre'], len(dit), len(wh), len(ecrit)))
    for w, (s, e) in zip(ecrit, tec):
        mots.append({'i': len(mots), 'w': w, 's': round(t0 + s, 3), 'e': round(t0 + max(e, s + .04), 3), 'ch': i})
    t0 += len(x) / SR
pcm.append(np.zeros(int(1.0 * SR), np.int16)); audio = np.concatenate(pcm)
# les débuts doivent croître
for a_, b_ in zip(mots, mots[1:]):
    if b_['s'] < a_['s']: b_['s'] = round(a_['s'] + .02, 3)
    if b_['e'] <= b_['s']: b_['e'] = round(b_['s'] + .05, 3)
wavfile.write('audio/voix.wav', SR, audio)
dur = round(len(audio) / SR, 3)
json.dump({'duration': dur, 'words': mots}, open('mots.json', 'w'), ensure_ascii=False, indent=0)
print('durée', dur, 's =', int(dur // 60), 'min', round(dur % 60), 's ;', len(mots), 'mots')
deb = {}
for m in mots: deb.setdefault(m['ch'], m)
for (t, nd, nw, ne), i in zip(rapport, range(12)): print(f"{i:2d} {t:32s} dits {nd:4d} transcrits {nw:4d} affichés {ne:4d} · premier mot n° {deb[i]['i']} à {deb[i]['s']} s")
