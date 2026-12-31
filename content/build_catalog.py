"""Build the public narrative index. One line per original plot."""
from pathlib import Path
import json

root = Path(__file__).resolve().parent
items, genres = [], []
for row in (root/'stories.txt').read_text(encoding="utf-8").splitlines():
    if row.startswith('#'):
        genre, motif, voice = row[1:].split('|')
        if genre not in genres:
            genres.append(genre)
        continue
    title, event, a, b, joint = row.split('|')
    assert "{b}" in a and "{a}" in b, title
    items.append(dict(id=len(items)+1, collection=genres.index(genre), genre=genre,
                      motif=motif, voice=voice, title=title, event=event,
                      left=a, right=b, joint=joint))
# Numbers never change. A later story goes at the end of the file, under a repeated genre line.
first = items[:50]
assert len(items) == len({x['title'] for x in items}) >= 50
assert len(genres) == 10 and all(sum(x["genre"]==g for x in first)==5 for g in genres)
(root/'stories.json').write_text(json.dumps(items, ensure_ascii=False, indent=2)+'\n',encoding='utf-8',newline='\n')
