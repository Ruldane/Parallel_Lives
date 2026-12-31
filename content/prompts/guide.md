# Écrire une histoire Parallel Lives

Deux livres racontent le même moment. Chacun se lit seul. Le second change le sens d’au moins un geste du premier, grâce à une information nouvelle.

## Le texte

- Écris en français, à la première personne, au passé. Chaque narrateur a sa manière de regarder.
- Écris `{a}`, `{b}` et `{place}` à la place des prénoms et du lieu. Le logiciel les remplace et gère l’élision.
- Les prénoms changent d’un cadeau à l’autre. Évite les accords qui révèlent le genre d’un narrateur.
- N’écris jamais la phrase ni le souvenir des lecteurs toi-même. Place un bloc `{"quote": "phrase"}` ou `{"quote": "memory"}`. Le logiciel insère les mots exacts.
- Dans la composition `bag`, utilise `{"torn": "phrase"}`. Chaque livre reçoit alors la moitié de chaque ligne.
- Les dialogues sont entre guillemets « ». N’utilise pas de tiret.
- Le souvenir doit provoquer un geste ou une conséquence. Un décor ne suffit pas.
- Ce sont des personnages. N’affirme jamais ce qu’une personne réelle a pensé.

## Un style par histoire

Changer de sujet ne suffit pas. Chaque histoire a sa propre écriture : à qui le narrateur parle, la longueur de ses phrases, le temps, la forme du récit, le genre d’humour ou de retenue. Les deux narrateurs d’une même histoire ne racontent pas non plus de la même façon. Décris ces deux manières dans `voice_a.form` et `voice_b.form`, puis tiens-les jusqu’à la dernière ligne.

Manières déjà employées dans la bibliothèque, à ne pas reprendre :

- La Valse des heures : un récit élégant et retenu, dans la langue d’un roman de 1897.
- Le Dernier Croissant : deux dossiers de mauvaise foi, avec bilans, preuves et phrases courtes.
- Le La du quatrième : un livre raconté par les sons, en longues phrases, et un livre adressé à un piano que l’on tutoie.

Quelques autres pistes : une liste, des lettres jamais envoyées, un mode d’emploi, un récit au présent qui se corrige, une voix qui répond à des questions, un journal tenu heure par heure.

## Les trois compositions

- `letter` : une lettre. Convient à toutes les histoires.
- `clocks` : deux horloges. L’une s’arrête, l’autre continue. À la dernière scène, elles n’indiquent plus la même heure.
- `bag` : un sachet déchiré. La phrase des lecteurs est coupée en deux entre les livres.

## Les dix collections

0 romance historique, 1 fantasy, 2 polar, 3 science-fiction, 4 aventure maritime, 5 comédie romantique, 6 saga familiale, 7 gothique, 8 voyage dans le temps, 9 jeunesse.

## Le contrôle

Le logiciel compare les deux livres sans modèle. Il refuse la publication si un secret apparaît trop tôt, si une citation change, si un objet a deux propriétaires, si une scène recule dans le temps ou si la fin utilise un détail absent d’un livre.
