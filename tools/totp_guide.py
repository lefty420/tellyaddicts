#!/usr/bin/env python3
"""Build the Top of the Pops episode guide from the TOTP Archive (totparchive.co.uk).

Every TOTP edition is listed by its broadcast date, a season per year, the episodes of a year in date order, so
On Demand can show TOTP by year and date (the library's own S23E04 style codes are a mix of numbering schemes).
Only facts are kept: date, runtime, presenters, and each act with its song and chart position.

    python3 tools/totp_guide.py [cache_dir]      # writes tools/totp-guide.json

Pages are fetched one a second and kept in cache_dir, so a second run only fetches what is new.
"""
import html
import json
import os
import re
import sys
import subprocess
import time

BASE = 'https://totparchive.co.uk/episode.php?id=%d'
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'totp-guide.json')
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
          'November', 'December']


def fetch(i, cache):
    path = os.path.join(cache, '%d.html' % i)
    if os.path.exists(path):
        return open(path, encoding='utf-8', errors='replace').read()
    for attempt in range(3):                # curl: it uses the system's certificates (python.org's Python has none of its own on a Mac)
        r = subprocess.run(['curl', '-s', '-f', '-m', '30', '-A', 'Mozilla/5.0 (TV episode guide reader)', BASE % i],
                           capture_output=True)
        if r.returncode == 0 and r.stdout:
            text = r.stdout.decode('utf-8', 'replace')
            break
        time.sleep(5 * (attempt + 1))
    else:
        return None
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)
    time.sleep(1)
    return text


def clean(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def parse(h):
    """One episode page -> dict, or None for a missing page ("Whoops!")."""
    m = re.search(r'<title>(\d\d)/(\d\d)/(\d{4}) - Episode', h)
    if not m:
        return None
    d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
    ep = {'a': '%04d-%02d-%02d' % (y, mo, d), 't': '%d %s %d' % (d, MONTHS[mo - 1], y)}
    rt = re.search(r'RUNTIME</p>\s*<p class="mb-0">\s*(\d+)\s*minute', h)
    if rt:
        ep['l'] = int(rt.group(1))
    no = re.search(r'EPISODE NO\.</p>\s*<p class="mb-0">\s*(\d+)', h)
    if no:
        ep['no'] = int(no.group(1))
    pres = re.findall(r"href='presenter\.php\?name=[^']*'>\s*([^<]+?)\s*</a>", h)
    pres = list(dict.fromkeys(p.strip() for p in pres if p.strip()))
    acts = []
    for row in re.findall(r'<tr id="\d+">(.*?)</tr>', h, re.S):
        song = re.search(r'<td>\s*([^<]+?)<span class="visually-hidden"> by ([^<]+)</span>', row)
        if not song:
            continue
        chart = re.findall(r'h5">\s*(\d+)\s*</p>', row)
        acts.append('%s - %s%s' % (clean(song.group(2)), clean(song.group(1)), ' (#%s)' % chart[-1] if chart else ''))
    ep['d'] = ('Presented by ' + ', '.join(pres[:-1]) + (' and ' if len(pres) > 1 else '') + pres[-1] + '. ' if pres else '') + \
        ('; '.join(acts) + '.' if acts else '')
    ep['d'] = ep['d'].strip()
    if pres:
        ep['p'] = pres
    return ep


def main():
    cache = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '.totp-cache')
    os.makedirs(cache, exist_ok=True)
    eps, misses, i = [], 0, 1
    while misses < 40:                      # the numbers run out a little after 2,200
        h = fetch(i, cache)
        e = parse(h) if h else None
        if e:
            eps.append(e)
            misses = 0
        else:
            misses += 1
        if i % 100 == 0:
            print(i, len(eps), flush=True)
        i += 1
    eps.sort(key=lambda e: (e['a'], e.get('no', 0)))
    n = {}
    for e in eps:                           # a season per year, the episodes of a year in date order
        y = int(e['a'][:4])
        n[y] = n.get(y, 0) + 1
        e['s'], e['e'] = y, n[y]
    out = {'format': 'telly-addicts-eps', 'v': 1, 'show': 'Top of the Pops', 'source': 'totparchive.co.uk',
           'eps': [{k: e[k] for k in ('s', 'e', 't', 'a', 'l', 'd', 'no') if k in e} for e in eps]}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print('wrote %s: %d episodes, %d to %d' % (OUT, len(eps), eps[0]['s'], eps[-1]['s']))


if __name__ == '__main__':
    main()
