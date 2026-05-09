import urllib.request, re
url = 'https://solo-leveling.fandom.com/wiki/Double_Dungeon'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read().decode('utf-8')
matches = re.findall(r'<img[^>]+src="([^"]+)"', html)
for m in matches:
    if "static.wikia.nocookie.net" in m and "cb=" in m:
        if "Double_dungeon" in m.lower() or "cartenon" in m.lower() or "temple" in m.lower() or "statue" in m.lower():
            print(m)
