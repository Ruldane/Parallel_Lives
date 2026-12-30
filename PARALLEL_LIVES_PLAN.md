# Parallel Lives
## Plan produit, éditorial et technique · édition 2027

**Proposition.** Un couple reçoit deux livres portant le même titre. Sur le premier, le prénom d’Élise. Sur le second, celui de Gabriel. À la page où Élise pense qu’il l’abandonne, Gabriel raconte ce qu’il a dû sacrifier pour lui donner le choix de rester. Les deux personnes échangent leurs livres. Une dernière page, à ouvrir ensemble, révèle ce que personne ne pouvait comprendre seul.

**Décision produit.** Démarrer par le cadeau à deux voix. Proposer ensuite un roman solo où le client occupe le premier rôle. Garder la capacité d’écrire pour deux amis, deux membres d’une famille ou deux partenaires sans supposer la nature de leur relation. Le choix du genre, des pronoms, de l’époque et de l’intensité romantique est explicite.

### Mode d’emploi du dossier

- Pour essayer, ouvrir `dist/index.html` hors ligne. Les champs sont remplis avec un couple fictif. Cliquer sur une couverture, passer à « En parallèle » et comparer les trois actes.
- Pour présenter l’idée à un proche, ouvrir `dist/Parallel_Lives_Exemple.pdf`. Ce livret A5 de dix pages rassemble deux volumes courts, une fin commune et un souvenir.
- Pour développer, lire `README.md`, `AGENTS.md` et `CLAUDE.md` puis lancer les contrôles Docker de la section 10.
- Pour parcourir les univers, utiliser « 50 histoires » ou l’annexe A. Les deux perspectives et les révélations s’y trouvent. Éviter cette annexe avant de lire l’exemple.
- Le nom Parallel Lives est provisoire. Avant toute exploitation publique, vérifier sa disponibilité sur les marchés et supports visés.

### Inventaire honnête

| Dimension | Prototype livré | Cible à construire |
|---|---|---|
| Catalogue | 50 trames en français, 10 genres, 100 fragments de perspective et 50 révélations | Trames longues validées, éditions traduites et catalogue marchand |
| Lecture | Une nouvelle complète en deux fois trois actes et 49 paires d’extraits courts | Une œuvre solo ou deux livres autonomes de plusieurs chapitres |
| Personnalisation | Cinq champs, substitution locale et textes écrits à l’avance | Questionnaire progressif, transformation profonde de souvenirs et révision assistée |
| Design | Couvertures jumelles en miroir, dix familles visuelles, lecture synchronisée | Scènes sur mesure, collection papier, coffret et accessoires propres à chaque univers |
| API | FastAPI sert le bundle et produit les dossiers éditoriaux A ou B | Projets privés, comptes, versions, consentements et commandes |
| RAG | Recherche sémantique optionnelle sur les synopsis publics, profil CPU E5 à vérifier | RAG privé par projet et par point de vue, droits et chronologie |
| LLM | Aucun appel dans la démonstration | Anthropic ou OpenAI en option avec budget et validation |
| PDF | Export navigateur et exemple de lecture A5 | PDF imprimeur séparé par volume, épreuve physique et bon à tirer |
| Docker | Six services configurés, versions de développement et contrôle | Pile transactionnelle, observabilité, traitements asynchrones et sauvegardes |

Le même fichier HTML contient le catalogue et les deux points de vue. Cette caractéristique facilite la démonstration hors ligne. Elle exclut de promettre le secret entre lecteurs dans cette édition. Le formulaire ne sauvegarde rien sur un serveur. Fermer ou recharger la page efface les saisies. Exporter le PDF avant de quitter.

## 1. Le client, l’occasion et la preuve de valeur

### À qui vendre en premier

Le premier acheteur cherche un cadeau pour un anniversaire de rencontre, des fiançailles ou un anniversaire de mariage. Il a trois sources d’inquiétude. Le livre pourrait ressembler à un texte générique, attribuer à l’autre des pensées qu’il n’a jamais eues ou arriver après la date du cadeau. Les principales fonctionnalités doivent réduire ces risques.

| Segment | Déclencheur | Version à tester | Risque à lever |
|---|---|---|---|
| Couples | Date anniversaire | Deux nouvelles historiques ou contemporaines | Authenticité, discrétion du cadeau |
| Amis de longue date | Départ ou retrouvailles | Deux récits d’aventure | Éviter la romance implicite |
| Familles | Anniversaire marquant | Deux générations, un héritage | Autorisation des anecdotes, sujets sensibles |
| Lecteurs de genre | Cadeau pour soi | Roman solo avec un personnage fictif | Liberté de projection et qualité du style |
| Photographes de mariage, librairies | Offre complémentaire | Carte découverte, lien d’atelier partagé | Marge du partenaire et confidentialité |

**Signal de marché.** Lors de l’acquisition de Wonderbly, Penguin Random House indiquait plus de 11 millions de livres personnalisés vendus dans plus de 140 pays, adultes et enfants confondus. Cette donnée porte sur la catégorie entière. Elle ne mesure ni la demande de romans à double point de vue, ni le coût d’acquisition d’une commande en France. [Annonce de l’éditeur](https://global.penguinrandomhouse.com/announcements/prh-acquires-wonderbly-one-of-the-uks-fastest-growing-independent-publishers-and-leader-in-personalized-gift-books/).

### Une promesse testable

> **Votre histoire, racontée de chaque côté de la page.**  
> Confiez-nous trois souvenirs. Recevez deux livres qui racontent la même aventure, chacun avec son propre secret.  
> **Lire les deux premières pages.**

Cette formulation vise l’offre longue. Sur la démo, annoncer clairement cinq champs dont un souvenir et une paire d’extraits. Le message d’acquisition doit correspondre au format réellement livré.

**L’effet recherché.** Pendant la lecture du premier volume, le lecteur pense avoir compris une scène. À la même heure dans l’autre volume, un détail parfaitement compatible renverse son interprétation. L’émotion vient de la redécouverte. Le lecteur doit pouvoir identifier un souvenir à lui, même si les noms ont été masqués.

### Test commercial de quatorze jours

1. **Jours 1 et 2** — Fabriquer trois exemples fictifs, un anniversaire de couple, deux amis et deux générations. Utiliser une nouvelle relue et deux courtes scènes. Expliquer le degré de personnalisation de chaque exemple.
2. **Jours 3 et 4** — Faire essayer le prototype à cinq acheteurs potentiels. Observer quand ils comprennent le principe. Leur demander quel souvenir ils seraient à l’aise de partager et quel passage mériterait d’être imprimé.
3. **Jours 5 à 7** — Montrer la double scène sur une page de précommande et à deux partenaires éventuels. Présenter un prix, une longueur, une date et le nombre de retouches comprises. Ne prendre aucune commande qui ne puisse être tenue.
4. **Jours 8 à 12** — Produire trois à cinq pilotes payants en service accompagné. Rédiger ou relire chaque texte manuellement. Chronométrer collecte, écriture, correction, préparation du PDF et assistance. Ne pas automatiser l’impression à ce stade.
5. **Jours 13 et 14** — Contacter séparément acheteurs et destinataires qui ont accepté de répondre. Demander quels passages ils ont reconnus, lesquels sonnaient faux et si l’échange de livres a changé leur lecture.

**Décision proposée.** Sur 20 démonstrations auprès de personnes ayant réellement un cadeau à offrir, chercher au moins trois paiements au prix annoncé, deux lecteurs capables de citer un détail personnel au-delà du prénom et une marge positive après temps éditorial. Petite expérience exploratoire, sans prétention statistique. Si les commandes arrivent mais que les reprises absorbent la marge, revoir la longueur et le prix. Si les gens aiment l’extrait mais n’achètent pas, tester séparément occasion, confiance, prix et délai avant d’étendre le catalogue.

## 2. Offres et économie unitaire

Les montants ci-dessous sont des hypothèses commerciales. Ne pas les utiliser comme preuve de la disposition à payer. Les longueurs visées concernent les futures éditions. Le prototype actuel reste beaucoup plus court.

| Offre cible | Contenu envisagé | Prix public à tester |
|---|---|---:|
| Découverte | Une scène publique, deux regards | Gratuit |
| Solo numérique | Une nouvelle de 2 000 à 3 000 mots | 19 € |
| Duo numérique | Deux nouvelles de 1 800 à 2 500 mots, révélation partagée | 39 € |
| Solo imprimé | Un livre court composé et relu, format à qualifier | 59 € |
| Coffret duo | Deux livres de 4 000 à 6 000 mots chacun, étui, carte commune | 119 € |
| Sur mesure | Entretiens, auteur humain, épreuve et retouches convenues | Sur devis |

**Pilote recommandé.** Tester d’abord un duo numérique à 39 € pour une paire d’extraits développés, avec longueur annoncée et revue plafonnée. Si la rédaction requiert une heure pleine, proposer un tarif de service supérieur aux acheteurs suivants ou réduire le périmètre. Ne pas vendre six mille mots relus au prix d’une simple démonstration.

### Cas chiffré interne, en euros de recette nette

| Poste hypothétique du coffret | Coût |
|---|---:|
| Production des deux exemplaires | 24,00 |
| Étui et carte | 8,00 |
| Préparation et expédition | 10,00 |
| Frais de paiement | 3,00 |
| Génération, recherche et rendu | 2,00 |
| Relecture, 30 min à 30 €/h | 15,00 |
| Provision support et réimpression | 5,00 |
| **Coûts variables hors acquisition** | **67,00** |

Si la recette nette réellement conservée avant ces coûts est de 100 €, la contribution avant acquisition est de 33 €. Avec 18 € de coût d’acquisition, il reste 15 € par commande pour absorber les charges fixes. Avec 900 € de frais fixes, il faut 60 commandes pour atteindre l’équilibre dans cet exemple. Une relecture de 60 minutes au lieu de 30 absorbe les 15 € restants. Valider chaque chiffre avec les coûts réels et distinguer prix public, taxes, net marchand et commissions.

Formules de pilotage :

- Contribution par commande = recette nette − production − logistique − paiement − génération − temps humain − retours − acquisition.
- Coût d’acquisition maximal = recette nette − autres coûts variables − contribution visée.
- Seuil de couverture = arrondi supérieur des frais fixes divisés par la contribution unitaire, lorsque celle-ci est positive.
- Coût de génération = somme des catégories de tokens facturées au tarif daté du fournisseur, plus les frais fixes applicables et les reprises. Ne pas facturer deux fois les mêmes tokens.

## 3. Parcours de création et consentement

### Premier écran

Présenter immédiatement les couvertures avec les deux prénoms. Un bouton change d’univers. Cliquer sur un livre ouvre la voix correspondante. Le mode « En parallèle » aligne les scènes de la même heure. L’aperçu est accessible avant toute demande de compte. Les illustrations de démonstration sont des dessins vectoriels originaux. Elles ne nécessitent ni modèle d’image ni photographie privée.

### Questionnaire progressif pour la version longue

| Étape | Question à l’acheteur | Sortie |
|---|---|---|
| Intention | Pour qui est le livre et que doit ressentir la personne à la dernière page ? | Occasion, ton, relation et date |
| Personnages | Quels prénoms, appellations et accords utiliser ? | Profils distincts et limites |
| Décor | Quel univers vous attire ? Quel lieu réel doit y laisser une trace ? | Trame, époque, lieu d’ancrage |
| Trois souvenirs | Décrivez votre rencontre, un moment ordinaire et un imprévu dont vous riez encore. | Événements datés ou approximatifs |
| Détails sensoriels | Quel objet, bruit, geste ou parfum vous rappelle cette personne ? | Motifs qui feront avancer l’action |
| Verbatim | Quelle phrase doit apparaître exactement ? | Citation verrouillée |
| Frontières | Que faut-il éviter, même sous forme de fiction ? | Interdits, intensité, exclusions |
| Liberté romanesque | Peut-on déplacer le lieu, inventer un secret, changer de siècle ? | Transformations autorisées |
| Relecture | Ces faits sont-ils justes ? Qui peut voir chacun d’eux ? | Fiche personnalisée validée |
| Objet cadeau | Souhaitez-vous un seul fichier, deux fichiers ou un coffret ? | Mode de livraison et destinataires |

Ne demander les coordonnées d’expédition qu’au moment nécessaire. Pour un cadeau surprise, ne jamais envoyer d’invitation au destinataire par défaut. Prévoir un mode sans photo, sans voix et sans données excessives. Pour une première version commerciale, privilégier les projets d’adultes et les personnages fictifs. L’extension familiale demande une revue spécifique avant collecte de données réelles concernant des mineurs.

### Transformer un souvenir sans le trahir

Entrée fictive : « On a raté notre train à Strasbourg. On a bu le même café dans deux tasses dépareillées. Il m’a dit qu’on avait encore le temps. »

| Élément | Nature | Traitement autorisé |
|---|---|---|
| Strasbourg | Fait confirmé | Conserver le lieu ou proposer une transposition explicitement approuvée |
| Deux tasses différentes | Détail concret | Réutiliser comme indice matériel lors du dénouement |
| « On a encore le temps. » | Citation protégée par le projet | Respecter le texte et la ponctuation |
| Bal en 1897 | Invention littéraire | Identifier comme fiction dans la fiche d’approbation |
| Montre donnée à l’horloger | Invention de l’intrigue | Accessible au narrateur B avant la révélation |
| « Il avait peur de l’engagement » | Attribution personnelle non confirmée | Exclure ou transformer en incertitude du personnage fictif |

Chaque détail sensible dispose d’un bouton « retirer des deux livres ». Demander ensuite une revue des paragraphes dépendants, du résumé, des citations, de la couverture et du PDF. La suppression doit inclure aussi les vecteurs et les exports selon les règles de conservation.

## 4. Le moteur des deux points de vue

### Ordre de fabrication

1. Séparer les faits reçus, les formulations à conserver et les inventions permises.
2. Construire une chronologie commune, verrouiller l’époque, les lieux, les déplacements, les objets et le moment précis des révélations.
3. Écrire une fiche de voix par narrateur. Lui donner un rythme, un registre, des connaissances et une manière de mal interpréter les événements.
4. Pour chaque scène, produire deux vues filtrées. Les faits observables doivent concorder. L’intention, l’attention et le jugement peuvent différer.
5. Écrire les deux scènes depuis leur vue respective. Éviter de transmettre intégralement le texte A au rédacteur de B, ce qui favoriserait la paraphrase.
6. Reconstituer la chronologie à partir des deux textes et comparer les événements à la source. Corriger la scène fautive uniquement.
7. Composer une coda commune qui réinterprète un détail déjà présent dans les deux livres. Ne pas résoudre le conflit par un personnage inconnu introduit à la dernière ligne.
8. Geler les deux manuscrits, leurs références et leur sommaire ensemble, puis produire le bon à tirer.

### Scénario de référence · La Valse des heures

| Instant | Fait commun | Vision d’Élise | Vision de Gabriel |
|---|---|---|---|
| 22 h 30 | Une transaction avec l’horloger | Inconnue | Sa montre paie l’arrêt du cadran du bal |
| Avant 23 h | La phrase habituelle revient | Elle croit entendre un adieu | Il tente de demander du temps |
| 23 h | Une main se retire, la pendule s’arrête | Elle se croit abandonnée | Il va chercher la malle |
| Sur le quai | Une étiquette blanche est présentée | Elle peut choisir le départ | Il renonce à choisir pour elle |
| 23 h 04 | Le train part sans eux | Une chaîne vide attire son regard | Il connaît le prix de ces quatre minutes |
| Coda | Deux horloges existaient | Elle comprend le geste | Il découvre la réponse dans le dessin de la flèche |

Le cadran de la salle et l’horloge ferroviaire sont des entités différentes. Une version où l’horloger retarde réellement le train échoue au contrôle. Une version où Élise interprète la fuite comme un adieu est valide. L’exemple montre la différence entre contradiction factuelle et point de vue subjectif.

### Schéma d’une scène commune

```json
{
  "edition": "PL-01-fr-v1",
  "scene_id": "platform-03",
  "time": "1897-12-31T23:00:00",
  "place": "station-ballroom",
  "public_facts": ["hands_separate", "ball_clock_stops"],
  "knowledge": {
    "A": ["blue_ticket", "familiar_phrase"],
    "B": ["pocket_watch_traded", "train_on_time"]
  },
  "beliefs": {
    "A": ["departure_means_rejection"],
    "B": ["four_minutes_are_enough"]
  },
  "objects": {
    "watch": "clockmaker",
    "chain": "B",
    "ticket": "A"
  },
  "reveal_after": {"pocket_watch_traded": "B.1"},
  "forbidden_for_A": ["pocket_watch_traded"],
  "pair_rule": "train_departure_is_not_delayed"
}
```

Le code d’autorisation évalue à la fois la perspective et le chapitre. La lecture autorisée de B.1 ne donne jamais à A le droit de connaître le fait pendant sa propre narration. Dans une lecture croisée, la connaissance du lecteur peut précéder celle du personnage.

### Échelle de personnalisation

- **Niveau 1, démo fournie** — prénoms, lieu, phrase, souvenir et couvertures.
- **Niveau 2, objectif du pilote** — un détail fourni remplace un objet central, modifie une action et revient dans la révélation.
- **Niveau 3, édition sur mesure** — trois souvenirs changent la construction de plusieurs chapitres. Deux commandes du même univers ont des parcours et des résolutions distincts.
- **Niveau 4, coauteur humain** — entretien, voix retravaillées, épreuve, vérification des passages attribués et accompagnement éditorial.

Test simple du niveau 2 : remplacer « deux tasses » par « un carnet égaré ». Si l’intrigue peut rester intégralement identique, la personnalisation n’est pas encore assez profonde.


## 5. Design de collection et expérience de lecture

### Identité commune

L’atelier montre deux livres côte à côte, des textures de papier, des filets fins et un motif qui se répond d’une couverture à l’autre. Le fond de l’atelier reste discret pour montrer le produit que le client va offrir. Chaque livre a un prénom, un numéro de volume et le même titre. L’objet commun prend deux orientations. Pour la production, prolonger le dessin sur deux dos alignés afin de révéler un troisième motif lorsque les livres sont rangés ensemble.

Les polices de démonstration sont intégrées dans le HTML avec leurs licences. Aucun téléchargement de police au chargement. L’illustration principale est un dessin vectoriel. Éviter les arrière-plans photographiques génériques et les faux avis clients. Conserver une taille de texte confortable, la sélection du texte, une alternative au mouvement et des boutons compréhensibles au clavier.

### Dix directions de réalisation

La démo applique des compositions de couverture par genre et une page de lecture commune conçue pour la comparaison. Les dispositifs suivants sont l’objectif de la version immersive.

| Collection | Lecture individuelle | Révélation lorsque les volumes se rejoignent |
|---|---|---|
| Romance historique | Invitation, portrait gravé, billet plié et marges manuscrites | La même heure est affichée par deux cadrans |
| Fantasy | Carte des serments qui se ramifie sur les bords du texte | Les cartes superposées révèlent un troisième chemin |
| Polar | Dépositions, pièces datées, ombres de documents à soulever | L’intervalle entre deux témoignages fait apparaître un alibi |
| Science-fiction | Journal de mission et messages décalés dans le temps | Deux pistes temporelles s’alignent sur un signal |
| Aventure maritime | Carnet en mer et lettres du rivage | Les amers de la carte A répondent aux feux de la carte B |
| Comédie romantique | Dialogue rythmé, apartés et corrections spontanées | Une réplique mal entendue change de sens |
| Saga familiale | Pages d’album, objets légendés et arbre de parenté | Une photographie retrouve sa légende |
| Gothique | Fenêtres étroites, texte en reflet et lettres sous le papier | Deux découpes de lumière révèlent une porte |
| Voyage temporel | Dates désordonnées et chapitres à retourner | Le premier chapitre de A prolonge le dernier de B |
| Aventure familiale | Carte pliante et objets à retrouver | Les deux moitiés d’un dessin forment un refuge |

**Contrôle anti-répétition.** Définir pour chaque histoire longue une géométrie, un objet, une action, un mode de révélation et une syntaxe typographique. Comparer les captures sans couleur avec quatre histoires voisines. Si les différences reposent surtout sur la palette, retravailler l’organisation de la page et la façon de révéler le secret. L’édition imprimée doit traduire l’interaction par un pli, un renvoi, un calque, une page en vis-à-vis ou un signet. Une édition sonore ne devra jamais être indispensable pour comprendre la scène.

### Écrans à développer

| Route cible | Action principale | Cas difficile à traiter |
|---|---|---|
| /collections | choisir un univers, une relation et une durée | recherche vide, format non disponible |
| /studio/new | commencer avec un exemple fictif | l’utilisateur ne souhaite pas donner de vrai nom |
| /studio/{id}/memories | saisir, classer et retirer des souvenirs | deux souvenirs se contredisent |
| /studio/{id}/facts | distinguer réalité et invention | date approximative ou citation non négociable |
| /studio/{id}/preview | lire une scène en A, B ou regard croisé | une seule perspective est autorisée |
| /studio/{id}/revise | proposer une correction locale | la correction implique un changement dans le second livre |
| /studio/{id}/proof | vérifier les noms, l’épreuve et le prix | changement après validation, titre trop long |
| /orders/{id} | suivre la production | paiement reçu, rendu en échec |
| /read/{id} | ouvrir le livre qui a été partagé | lien révoqué ou mauvais destinataire |
| /together/{id} | ouvrir le secret commun | le second lecteur est absent |
| /admin/review | relire une commande assignée | accès expiré à un projet privé |

État serveur avec TanStack Query, brouillon de formulaire isolé, transitions locales du lecteur avec un réducteur. Aucun souvenir en paramètre d’URL ou outil d’analyse. Au changement de projet, vider le cache privé. Prévoir une continuation solo si l’autre lecteur diffère son ouverture.

## 6. Architecture et découpage du code

### Démo livrée

```text
src/main.tsx                    Composition et navigation
src/core/story.ts               Trames, champs et projections locales
src/core/novella.ts             Les six scènes de la nouvelle
src/studio/Studio.tsx           Formulaire et couvertures
src/studio/Picker.tsx           Recherche, filtre et sélection
src/studio/*.css                Formulaire, présentation, catalogue, mobile
src/art/Cover.tsx               Construction des deux volumes
src/art/Emblem.tsx              Dessins vectoriels par famille
src/art/collections.ts          Encres et numéros de collection
src/book/Reader.tsx             Deux regards, lecture parallèle, pages imprimées
src/book/reader.css             Papier, lisibilité et format A5
stories.txt                     Source des 50 trames
src/stories.json                Catalogue généré et versionné
api/app.py                      Serveur local et contrats
api/brief.py                    Vues A et B pour l’éditeur
api/data.py                     Index et projection de catalogue
api/discovery.py                Recherche locale optionnelle
api/download.py                 Téléchargement de la révision E5 au build
scripts/catalog.py              Validation du catalogue et génération JSON
scripts/build.mjs               Bundle HTML autonome avec licences
scripts/print.py                Génération de l’exemple avec Chromium
tests/                          Contrôles HTTP et navigateur
infra/Dockerfile                Construction multi-étape
compose.yaml                    Orchestration Docker Compose
```

### Produit cible

```mermaid
flowchart TD
  U["Atelier React"] --> API["FastAPI"]
  API --> DB[("PostgreSQL et pgvector")]
  DB --> W["Worker éditorial"]
  W --> F["Faits et droits des narrateurs"]
  F --> R["Recherche privée"]
  R --> E["E5 local"]
  R --> DB
  W --> G["Passerelle de génération"]
  G --> L["Anthropic ou OpenAI"]
  W --> Q["Vérification croisée"]
  Q --> H["Relecture et bon à tirer"]
  H --> PDF["Rendu EPUB et PDF"]
  PDF --> Files["Stockage privé"]
  Files --> API
```

Commencer avec une application Python modulaire, un worker séparé et une base transactionnelle. Le serveur HTTP ne conserve pas de requête ouverte pendant la génération de deux livres. Les ports isolent la base, les modèles, le stockage et l’impression. Déployer séparément le service d’embeddings pour ne pas charger le modèle dans chaque processus API.

```text
apps/web/src/
  shell/                 router, sessions, locale, accessibility
  features/
    catalog/             filters, samples, collection picker
    memories/            intake, ownership, transformations
    proof/               fact review, diff, approval
    reader/              chapter view, sync cursor, reveal gate
    checkout/            quote, confirmation, order status
    authoring/           story templates, scene graph, release checks
  collections/
    historical/          Letter, DanceCard, ClockSpread
    mystery/             Testimony, Evidence, Timeline
    maritime/            Chart, Lighthouse, ShipLog
  ui/                    typography, button, dialog, progress
  generated/             OpenAPI types
apps/server/src/parallel/
  bootstrap/             settings.py, wiring.py, lifespan.py
  entrypoints/           api.py, worker.py, cli.py
  projects/              create.py, revise.py, permissions.py
  memories/              intake.py, policy.py, resolve.py
  canon/                 facts.py, clock.py, objects.py, knowledge.py
  plotting/              outline.py, scenes.py, graph.py
  writing/               brief.py, prompts.py, compose.py, repair.py
  retrieval/             split.py, scope.py, index.py, fuse.py
  quality/               facts.py, voices.py, repetition.py, approval.py
  rendering/             html.py, epub.py, preflight.py, covers.py
  orders/                quote.py, payment.py, fulfillment.py
  ports/                 llm.py, embed.py, storage.py, print.py
  adapters/              postgres/, anthropic/, openai/, files/
  jobs/                  draft_pair.py, validate_pair.py, render_pair.py
  http/v1/               DTOs, dependencies and endpoints
content/                 author-approved story packs and localized assets
infra/                   compose, images, migration, backup, monitoring
```

**Règles.** Une fonction porte une décision claire. Viser 10 à 35 lignes par fonction, 40 à 120 pour un composant React et une revue de découpage vers 220 lignes applicatives par fichier. Les longs manuscrits et les types générés sont des données. Ne pas les découper artificiellement en microfichiers. Extraire les dessins de chaque collection dès qu’ils évoluent indépendamment. Les services métier ignorent FastAPI, les SDK et les entités ORM. Les routes convertissent les données, exécutent un cas d’usage et traduisent les erreurs.

Verrouiller Node et les dépendances npm. Pour le serveur de production, Python 3.12, uv avec lockfile vérifié, FastAPI, Pydantic, SQLAlchemy 2, psycopg 3 et Alembic. Prévoir Ruff et un contrôleur de types strict, ESLint, TypeScript strict et Playwright. Générer les types du client depuis OpenAPI. Garder les commentaires et noms de code en anglais. Le premier catalogue, la documentation destinée au porteur du projet et l’interface sont en français.

## 7. Schéma de données et API

### Base cible

Utiliser des identifiants opaques, des horodatages techniques UTC et une chronologie fictive séparée qui tolère dates approximatives et univers imaginaires. Séparer informations de commande, souvenirs, versions de manuscrit et droits de lecture.

| Entité | Colonnes représentatives | Contrainte décisive |
|---|---|---|
| users, projects, project_members | owner_id, locale, role, expires_at | accès vérifié à chaque requête |
| editions, plot_versions | code, language, content_hash, release_status | édition publiée immuable |
| characters | project_id, pseudonym, pronouns, relationship | aucun genre inféré du prénom |
| memories, memory_versions | source, text_ref, approved, allowed_transformations | piste de révision et retrait |
| facts | kind, confidence, wording, origin_ref | identité exacte des faits verrouillés |
| knowledge_grants | fact_id, perspective, from_scene, until_scene | habilitation par point de vue |
| scene_pairs, scenes | sequence, event_ref, viewpoint, dependency_ids | au plus une scène par paire, perspective et révision |
| object_states | object_id, scene_index, holder, status | pas de propriétaire simultané impossible |
| manuscripts, chapters | edition_id, narrator, revision, text_ref | les deux volumes partagent un même canon |
| chunks, vectors | project_id, scope, profile, source, vector(384) | profil et droits identiques à la recherche |
| jobs, events | status, lease, request_key, cursor, revision | reprise et déduplication |
| model_calls, cost_ledger | model, input_count, output_count, price_id, cost_micros | pas de double règlement d’un même appel |
| proofs, approvals | pdf_ref, digest, approved_at, approver | aucun envoi d’une version différente |
| orders, payments, print_jobs | order_state, external_ref, quantity, idempotency_key | pas de second tirage en cas de réessai |
| access_links, deletion_jobs | audience, expires_at, revoked_at, deletion_scope | révocation et expiration contrôlées |

Cloisonner les lignes par projet, par rôle et par lecteur. L’API utilise un rôle non propriétaire, avec règles de visibilité et tests de réutilisation de connexion. Les objets téléchargeables sont privés. Les clés d’accès au stockage sont différentes des références visibles dans les URLs. Une contribution de B décrite comme privée ne doit jamais être envoyée à A, même sous forme de résumé. Si un achat surprise doit être approuvé intégralement par A, ne pas demander de contribution privée à B pour ce même achat.

### API déjà fournie

| Requête | Résultat |
|---|---|
| GET / | application autonome servie par FastAPI |
| GET /health | 50 récits disponibles |
| GET /docs | page de documentation interactive lors du lancement local |
| GET /api/stories | titre, identifiant, genre et événement central |
| POST /api/brief | fiche de préparation du narrateur A ou B, sans appel génératif |
| GET /api/discover?q=horloge | suggestions locales si le profil discovery est actif |

```json
{
  "story_id": 1,
  "view": "A",
  "name_a": "Élise",
  "name_b": "Gabriel",
  "place": "Strasbourg",
  "memory": "Notre premier café sur le quai, servi dans deux tasses dépareillées.",
  "phrase": "On a encore le temps."
}
```

Le dossier éditorial renvoie le narrateur sélectionné, le fragment de fiction, la voix, l’événement commun et les éléments transmis. Le formulaire HTML se suffit à lui-même. Cette API de préparation permet de tester l’architecture sans clé et ne pilote pas encore le texte affiché. La démonstration n’est pas conçue pour être exposée directement comme application multiclient.

### API transactionnelle à construire

| Requête | Comportement |
|---|---|
| POST /v1/projects | créer un brouillon et une édition de référence |
| PATCH /v1/projects/{id}/memories | écrire une révision et invalider les dépendances modifiées |
| POST /v1/projects/{id}/canon/approve | figer le périmètre autobiographique et les libertés permises |
| POST /v1/projects/{id}/estimate | prévoir nombre d’appels, coût maximal et formats |
| POST /v1/projects/{id}/generate | réserver le budget et retourner 202 avec job_id |
| GET /v1/jobs/{id}/events | progression SSE reprenable et expurgée |
| GET /v1/projects/{id}/chapters/{n} | retourner la ou les perspectives autorisées seulement |
| POST /v1/projects/{id}/revision | appliquer une demande ciblée et analyser l’impact sur les deux volumes |
| POST /v1/projects/{id}/proofs | produire une nouvelle épreuve, sans impression |
| POST /v1/proofs/{id}/approve | confirmer l’empreinte exacte et les options choisies |
| POST /v1/orders | transformer l’épreuve autorisée en commande après les contrôles requis |
| POST /v1/orders/{id}/share | générer un accès révocable à la bonne version |
| DELETE /v1/projects/{id} | bloquer l’accès, planifier la purge et communiquer le périmètre résiduel |

### Cycle de traitement

Brouillon → faits validés → plan validé → rédaction A et B → contrôle croisé → révision → épreuve → accord → livraison. Prévoir aussi annulation, arrêt de coût, erreur technique et revue humaine. Le paiement a un état indépendant. Une épreuve à jour ne signifie pas qu’un règlement a été reçu.

Réclamer un travail dans une transaction courte avec verrouillage de ligne et bail, libérer avant l’appel modèle, sauvegarder un reçu après réponse puis écrire le texte sous contrôle de version. Réutiliser la clé d’opération pour le même contenu. Si l’appel externe a pu être facturé sans retour certain, marquer l’état ambigu et rapprocher les reçus avant répétition. Toute modification du texte invalide le bon à tirer précédent. Un nouvel envoi physique exige une commande explicite.

## 8. RAG, embeddings et modèles génératifs

### Services locaux

Le profil de recherche fourni emploie `intfloat/multilingual-e5-small`, licence MIT selon sa fiche, révision `614241f622f53c4eeff9890bdc4f31cfecc418b3`. Le service charge les poids localement après leur téléchargement au build. Vecteurs normalisés de dimension 384, comparaison cosinus, préfixes `query: ` et `passage: `, y compris en français. L’index public de 50 synopsis tient en mémoire. La recherche de l’atelier HTML reste lexicale et peut fonctionner sans serveur.

Le RAG privé de la version longue doit utiliser la même interface d’encodage local et un stockage pgvector. Aucune clé d’embeddings à renseigner. Une clé Anthropic ou OpenAI devient utile uniquement si le propriétaire de l’installation active l’écriture générative. Dans ce cas, les morceaux choisis pour la consigne sortent de la machine. L’annoncer avant d’activer ce mode.

| Corpus | Données | Portée |
|---|---|---|
| Découverte | genre, titre et amorce | publique |
| Référence du genre | contraintes d’époque et vocabulaire original | édition et langue |
| Souvenirs privés | anecdotes autorisées et interprétations approuvées | projet, voix, chapitre |
| Continuité | chapitres acceptés, objets et détails déjà révélés | version du manuscrit |
| Contrôle éditorial | secrets futurs, interdits et chronologie complète | relecteur et contrôle dédié |

### Pipeline de récupération

1. Créer une révision immuable des sources autorisées et de leur origine. Ne pas envoyer les souvenirs privés à l’index public.
2. Découper par événement, paragraphe ou réplique, idéalement 120 à 280 tokens par unité au départ. Mesurer avec le tokenizer du modèle, garder les citations entières et respecter la limite du modèle, préfixe compris.
3. Déterminer depuis la session l’ensemble des pièces admissibles avant la recherche. Un fait obligatoire est chargé directement par son identifiant. Le voisinage vectoriel sert à retrouver des détails complémentaires.
4. Filtrer projet, version, langue, voix et seuil de révélation. Appliquer le même périmètre à la recherche lexicale et dense. Commencer par une recherche exacte sur le petit corpus autorisé.
5. Sélectionner les meilleurs résultats lexicaux et vectoriels, fusionner leur classement par somme de `1 / (60 + rang)` et enlever les doublons. Conserver quatre à six passages avec un plafond éditorial explicite.
6. Si un fait obligatoire manque, suspendre la rédaction. En cas d’information facultative inconnue, omettre le détail ou proposer une invention si le client l’a autorisée.
7. Joindre les références au résultat interne. Révoquer les fragments retirés, les résumés dérivés et les caches. Une révision supprimée n’est jamais resservie au prétexte qu’un ancien manuscrit l’utilisait.

### Contrat de génération

Un adaptateur local lit des textes écrits par l’équipe. Deux adaptateurs distants, à ajouter, s’appuient sur les SDK officiels Anthropic Messages et OpenAI Responses. Le choix du fournisseur est conservé dans le projet. Si une capacité manque, l’indiquer. Aucun changement de modèle, d’hébergeur ou de coût sans décision explicite. Les paramètres envoyés, modèles retournés et tarifs applicables figurent dans le manifeste interne.

```python
from dataclasses import dataclass
from typing import Protocol

@dataclass(frozen=True)
class SceneDraft:
    text: str
    used_fact_ids: tuple[str, ...]
    invented_detail_ids: tuple[str, ...]
    open_questions: tuple[str, ...]

class SceneWriter(Protocol):
    async def write(self, brief: "AuthorizedBrief") -> SceneDraft: ...
```

Ne pas exposer les clés dans `VITE_*`, la console navigateur, le HTML, les rapports ou les logs. Limiter les tentatives et la concurrence. La configuration serveur sélectionne le modèle après test de capacités, avec budget de sortie et durée maximale. La version sans clé doit continuer d’afficher les aperçus éditoriaux existants.

### Révision ciblée

Exemple de demande : « Garde les deux tasses, mais remplace le train par un bateau. » Ce changement touche la date de départ, le lieu, les objets, le vocabulaire, la couverture et le dénouement. Afficher l’impact avant d’engager la reprise. Proposer une transposition maritime ou une révision de la trame. Conserver les citations approuvées. Régénérer les unités affectées et vérifier les deux livres. Ne pas réécrire gratuitement l’ensemble à chaque correction d’une virgule.

### Tests avant de choisir un modèle

Sélectionner deux trames par genre, puis trois jeux de souvenirs synthétiques par trame. Soit 60 projets et 120 perspectives par configuration, avant reprises. Démarrer avec deux projets et un budget très limité. À instructions comparables, masquer aux lecteurs le fournisseur et l’ordre de génération. Mesurer fidélité, divergence des voix, exactitude des citations, contradictions, présence de détails interdits et temps de révision humaine. Comparer le coût par paire acceptée et le taux de rejet. Toute divulgation d’un secret non autorisé est bloquante.


## 9. Impression, livraison et qualité

### Formats

L’export de démonstration met les volumes à la suite dans un seul PDF. Le bouton d’impression appelle le dialogue du navigateur. Pour un rendu proche de l’exemple, choisir A5, échelle 100 %, graphismes d’arrière-plan activés, marges du document et en-têtes du navigateur désactivés. Vérifier l’aperçu à chaque changement important, notamment les champs très longs. Le petit service d’impression Docker génère l’exemple fictif, sans reprendre les modifications d’un autre navigateur.

Pour une commande réelle, produire deux PDF intérieurs séparés, deux fichiers de couverture et une carte commune. Prévoir le fond perdu, la zone tranquille, les repères, la largeur du dos et le profil couleur à partir de la fiche du prestataire retenu. Ne pas déduire le dos d’une valeur générique. Conserver un PDF de lecture différent du PDF destiné à l’imprimeur.

### Chaîne de production cible

1. Figer les manuscrits, les polices, les illustrations, les données personnalisées autorisées et le format du livre.
2. Effectuer un rendu de lecture et tracer les sauts de page, tableaux, images et lettrines. Vérifier les lignes isolées, les pages trop creuses, le début de chapitre et les paragraphes tronqués.
3. Vérifier les prénoms, les accents et les caractères spéciaux dans le PDF extrait. Rechercher les placeholders résiduels et les phrases interdites. Examiner les pages rasterisées en plus de l’extraction.
4. Générer une maquette du coffret. Demander l’accord sur les prénoms, les deux perspectives, la dédicace, la quantité, le prix et la version. Le paiement n’est pas un accord implicite sur une nouvelle rédaction.
5. Pour le premier tirage, commander une épreuve physique de chaque finition envisagée. Tester la lisibilité des couvertures mates, l’alignement des deux volumes et la résistance de l’emballage.
6. Envoyer les fichiers validés après confirmation de commande, dédupliquer tout nouvel essai du prestataire et conserver le suivi. En cas d’incertitude, vérifier le statut avant une nouvelle impression.
7. Si la date du cadeau est proche et l’impression incertaine, proposer une carte de présentation numérique à télécharger. Ne jamais annoncer une date de livraison sans confirmation logistique.

### Contrôle éditorial avant accord

| Blocage | Test | Réaction |
|---|---|---|
| Fait autobiographique inventé | comparaison aux entrées confirmées et revue humaine | retirer, reformuler comme fiction ou demander précision |
| Secret dévoilé trop tôt | règle de portée et lecture aveugle de A puis de B | réécrire la scène concernée |
| Objet à deux endroits | reconstruire les états successifs | corriger le déplacement ou la date |
| Narrateurs interchangeables | test de reconnaissance sans prénom | revoir la fiche de voix et les gestes |
| Citation altérée | comparaison exacte après normalisation convenue | réinsérer la citation verrouillée |
| Sujet exclu | contrôle sémantique et humain | bloquer la publication |
| Souvenir plaqué | masquer les noms et substituer une autre anecdote | retravailler le rôle causal du souvenir |
| Mauvais destinataire | comparer projet, volume, preuve et destinataire | interdire le partage |
| Document incomplet | recherche des balises et contrôle visuel | corriger la composition puis redemander l’accord |

### Protection des personnes

Utiliser des données fictives pendant le développement. Éviter les documents complets de messagerie, les dossiers médicaux et les pièces personnelles qui n’ajoutent rien à la narration. Si une réalisation implique des tiers, clarifier ce qui peut apparaître, ce qui doit rester privé et les transformations autorisées. Écarter par défaut les récits qui présentent des accusations intimes fictives comme des faits réels. Prévoir une voie humaine de correction et de retrait.

La politique commerciale finale doit préciser les traitements, sous-traitants, durées de conservation, droits de publication, conditions de vente et particularités de la personnalisation selon les pays concernés. Les faire valider avant lancement. Ce document d’architecture ne fixe pas de règle juridique par pays.

## 10. Exploitation et Docker Compose

### Kit local

Le seul prérequis pour les commandes suivantes est Docker avec Compose v2 en fonctionnement. Le build initial télécharge les images et dépendances. Les conteneurs exécutent toutes les étapes de la démo, y compris la compilation du frontend et la génération des pages imprimables. L’ouverture du HTML déjà construit est une facilité de lecture indépendante.

```bash
docker compose --profile "*" config --quiet
docker compose up --build -d --wait studio
docker compose ps
```

Ouvrir [l’atelier sur le port 8080](http://127.0.0.1:8080) ou [la documentation de l’API](http://127.0.0.1:8080/docs).

| Service | Profil | Usage |
|---|---|---|
| studio | défaut | validation du catalogue, compilation TypeScript et React, FastAPI au démarrage |
| dev | dev | Vite et rechargement du code source React, port 5173 |
| discovery | discovery | modèle E5 local, accès interne au port 8090 |
| tests | qa | vérification des 100 dossiers de narration et des erreurs |
| browser | qa | parcours Playwright avec Chromium sans accès réseau |
| print | print | reconstruction de l’exemple A5 dans le dossier exports |

```bash
docker compose --profile qa build tests browser
docker compose --profile qa run --rm tests
docker compose --profile qa run --rm browser
docker compose --profile print run --rm --build print
docker compose --profile discovery up --build -d --wait studio discovery
```

Tester [une requête sémantique](http://127.0.0.1:8080/api/discover?q=une%20gare%20et%20un%20secret). Seule la route de découverte emploie E5. Aucun fournisseur de génération n’est activé. Le premier démarrage du modèle peut nécessiter un téléchargement important. Une fois l’image construite, l’encodeur lit les poids locaux sans sortie Internet.

```bash
docker compose --profile dev up --build dev
```

Ouvrir [l’interface de développement](http://127.0.0.1:5173). Pour arrêter tous les profils après les essais :

```bash
docker compose --profile "*" down
```

### Passage à la plateforme complète

Créer une composition de production séparée. Exposer uniquement un proxy avec TLS. Isoler les réseaux d’entrée, de données internes et de sortie autorisée. Aucune base publiée directement. Les API d’Anthropic et d’OpenAI restent hébergées par leurs fournisseurs. Leur passerelle est conteneurisée dans l’application. Le site d’impression et les paiements sont des intégrations externes, avec adaptateurs fictifs en mode test.

| Service futur | Exécution | Vérification |
|---|---|---|
| proxy et web | bundle découpé par collection et routage API | chargement direct d’une page de reprise |
| postgres | PostgreSQL + pgvector sur volume | migrations, politiques d’accès et restauration |
| migrate | commande one-shot Alembic | réussite avant admission des travaux |
| worker | image serveur et point d’entrée dédié | reprise après arrêt, réservations et délais |
| writer-gateway | clients SDK et secrets montés par fichiers | tests locaux sans dépense |
| object-store | stockage privé des textes et épreuves | liens révocables et isolation |
| renderer | Chromium fixé, génération EPUB et profils imprimeur | contrôle du nombre de pages et de la composition |
| observability | métriques, traces expurgées et alertes | absence de texte personnel dans les journaux |
| backup | sauvegarde chiffrée hors du volume principal | restauration d’un projet avec son bon à tirer |

Construire les images depuis un clone vierge, verrouiller les dépendances Python et les digests après qualification. Le kit inclut un verrouillage npm. Des fourchettes Python restent à resserrer. Définir les limites de RAM, la concurrence et les lots en mesurant réellement le pic du navigateur et d’E5. Utiliser des rôles d’exécution réduits, des volumes distincts et des contrôles de santé sans requête payante. Les fichiers Compose ont été vérifiés structurellement. La construction des images, le démarrage et l’inférence réelle d’E5 restent à tester sur un hôte Docker.

## 11. Plan de livraison pour un développeur

| Lot | Jours indicatifs | Résultat et critère de passage |
|---|---:|---|
| L0 · Reproductibilité | 1 à 2 | qualifier Docker, figer les dépendances et reconstruire l’exemple depuis zéro |
| L1 · Pilote manuel | 3 à 5 | trois formats d’extraits et premier parcours client observé |
| L2 · Atelier privé | 4 à 6 | accès projet, questionnaire, revue des faits et suppression |
| L3 · Continuité | 4 à 7 | deux scènes alignées, objets et secrets testés, aperçu solo |
| L4 · Génération | 5 à 8 | premier adaptateur hébergé, phase locale, évaluation puis second adaptateur |
| L5 · RAG privé | 3 à 6 | extraits autorisés et tests de séparation sur plusieurs projets |
| L6 · Édition | 4 à 7 | révisions ciblées, épreuve des deux volumes et carte finale |
| L7 · Commande | 4 à 7 | paiement de test, ordre idempotent et simulation imprimeur |
| L8 · Pilote contrôlé | 3 à 6 | restauration, revue de données, cohérence et devis fournisseur |

Total indicatif de 31 à 54 jours d’ingénierie. Réestimer après L2. Ce chiffre exclut la rédaction de 50 romans complets, les travaux de revue externes, l’acquisition des clients, les délais de fabrication et les contrats partenaires.

### Dix premières sessions de 60 à 120 minutes

- [ ] Décompresser le kit, contrôler les six images et ouvrir les deux volumes.
- [ ] Imprimer le livret fictif et demander à un lecteur de résumer les deux interprétations.
- [ ] Créer une seconde scène complète à partir du Dernier Croissant pour tester le registre comique.
- [ ] Tester sur téléphone les noms composés et les citations longues.
- [ ] Rédiger les limites d’une offre pilote, la longueur annoncée et les modalités de correction.
- [ ] Recueillir cinq retours de lecture et documenter les mots employés par les acheteurs.
- [ ] Introduire une table de faits avec identifiants, autorisations, sources et révisions.
- [ ] Écrire trois tests négatifs sur la montre, l’heure de départ et la divulgation du secret.
- [ ] Mesurer sur deux scènes fictives le coût et le temps de relecture d’une génération activée volontairement.
- [ ] Décider du prochain lot en fonction des paiements, des corrections et de la qualité obtenue.

### Critères pour annoncer un produit commercial

Un utilisateur sait exactement ce qu’il achète et ce qu’il partage. Il peut vérifier les faits, refuser une invention, télécharger un exemplaire lisible et faire corriger une erreur. Les deux tomes respectent les mêmes événements et possèdent chacun une raison d’être lus. Une édition déjà approuvée ne peut pas être remplacée silencieusement. La restauration d’un projet, l’échec de paiement, la panne fournisseur et le retrait d’une contribution privée ont été testés. Un pilote ne devient pas automatiquement un produit commercial parce que le rendu est séduisant.

## 12. Références techniques

- [Fiche du modèle E5](https://huggingface.co/intfloat/multilingual-e5-small) et [révision du profil local](https://huggingface.co/intfloat/multilingual-e5-small/tree/614241f622f53c4eeff9890bdc4f31cfecc418b3)
- [Docker Compose, profils](https://docs.docker.com/compose/how-tos/profiles/) et [secrets](https://docs.docker.com/compose/how-tos/use-secrets/)
- [pgvector](https://github.com/pgvector/pgvector) et [PostgreSQL, isolation des lignes](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [OpenAI Responses](https://developers.openai.com/api/docs/guides/migrate-to-responses) et [Anthropic, appels d’outils](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)

## Annexe A · Les 50 trames

Les fiches suivantes révèlent les dénouements. Pour la lecture publique, s’en tenir à l’événement commun. Le catalogue est construit en dix ensembles de cinq. Les noms sont ceux du couple fictif de démonstration. Dans une édition développée, adapter les lieux, les rôles, les objets, les accords et le type de relation à chaque projet. Le premier récit comprend une nouvelle achevée dans le prototype. Les autres sont des scènes de découverte.


### 01 · Romance historique

Un médaillon de laiton, le profil des toits et deux fenêtres éclairées. Lettre, billet et récit à la première personne.

#### 01 · La Valse des heures

**Scène commune** — À onze heures, au bal de la gare, une main arrête la grande horloge.

- **Élise** — À onze heures, Gabriel a lâché ma main au milieu de la valse. Au-dessus des musiciens, les aiguilles ont cessé de tourner. J’ai cru que c’était une manière très coûteuse de me dire adieu.
- **Gabriel** — J’avais payé l’horloger avec ma montre. Il me fallait quatre minutes de plus pour descendre sur le quai, récupérer la malle de Élise et lui rendre la liberté de rester.

**Révélation** — Le train est parti à l’heure. Sur le quai, deux personnes ont dansé jusqu’au bout du morceau.

**Question de personnalisation** — Quel geste vous a fait comprendre que l’autre vous laissait le choix ?

#### 02 · Le Ruban de Bath

**Scène commune** — À Bath, en 1816, un ruban vert passe d’une manche à l’autre au concert.

- **Élise** — J’avais noué le ruban à mon poignet pour que Gabriel me reconnaisse. À la fin du concert, la personne qui le portait avait quatre-vingts ans et riait de ma surprise.
- **Gabriel** — Ma grand-tante avait parié que Élise oserait enfin traverser la salle. Je lui ai prêté le ruban. Elle a gagné le pari et nous a laissé sa loge.

**Révélation** — Sur le programme, la vieille dame avait prévu un entracte de deux heures.

**Question de personnalisation** — Quel objet discret vous permet de vous retrouver dans une foule ?

#### 03 · Deux places à l’Opéra

**Scène commune** — À Paris, une loge reste vide le soir d’une première attendue.

- **Élise** — De la fosse, je voyais le velours vide. Gabriel avait donc préféré une autre compagnie à ma première soirée de chef d’orchestre.
- **Gabriel** — J’avais vendu nos deux places afin de payer les copistes de Élise. Toute la soirée, j’ai suivi la mesure derrière la porte des artistes.

**Révélation** — La dernière page de la partition porte deux signatures et une tache de pluie.

**Question de personnalisation** — Quelle dépense l’autre a-t-il évitée pour vous aider à réaliser un rêve ?

#### 04 · Le Portrait de Florence

**Scène commune** — Une commande de mariage revient avec un espace blanc près du modèle.

- **Élise** — Le peintre avait effacé Gabriel. Je me suis demandé quelle somme mon père avait offerte pour obtenir ce vide.
- **Gabriel** — J’avais demandé au peintre une toile amovible. Je voulais que Élise décide chaque matin du visage à placer près du sien.

**Révélation** — Dans le cadre, on a retrouvé cinquante ans plus tard un petit miroir et deux portraits usés.

**Question de personnalisation** — Quelle image aimeriez-vous regarder tous les matins ?

#### 05 · Les Neiges de Prague

**Scène commune** — Un fiacre s’arrête sur un pont enneigé et son cocher disparaît.

- **Élise** — Quand Gabriel a fermé le rideau, j’ai reconnu le pont de nos séparations. Je me suis appliqué à compter les flocons sur la vitre.
- **Gabriel** — Le cocher était mon frère. Nous avions répété dix fois le geste du rideau pour laisser à Élise le temps de voir la surprise sur la berge.

**Révélation** — La neige n’a pas tenu sur les cent lanternes qui écrivaient leur adresse.

**Question de personnalisation** — Quelle surprise avez-vous préparée avec la complicité d’un proche ?

### 02 · Fantasy

Deux lunes et un passage taillé dans un rempart de montagnes. Prophéties contradictoires, serments et règles de magie explicites.

#### 06 · Le Royaume des deux lunes

**Scène commune** — La seconde lune disparaît le soir du couronnement.

- **Élise** — En voyant Gabriel dissimuler une sphère sous son manteau, j’ai cru comprendre le prix du trône. Nous n’aurions plus jamais de marées.
- **Gabriel** — La lune avait la taille d’une orange et tremblait de froid. Élise était la seule personne à qui je pouvais confier le secret de sa naissance.

**Révélation** — Le royaume a accordé trois nuits de repos par mois à sa plus jeune lune.

**Question de personnalisation** — De quelle petite chose fragile vous êtes-vous occupés ensemble ?

#### 07 · La Dette du dragon

**Scène commune** — Un dragon réclame un souvenir en paiement du passage.

- **Élise** — J’ai tendu à la bête la première journée que j’avais passée avec Gabriel. Je pensais pouvoir la retrouver dans mon journal.
- **Gabriel** — J’ai offert au dragon le même jour, vu depuis l’autre rive. Le marché interdisait les doublons. J’espérais que Élise s’en souviendrait.

**Révélation** — Le dragon a gardé le journal et rendu aux voyageurs leurs deux versions de la lumière.

**Question de personnalisation** — Racontez un jour que vous décrivez chacun de façon différente.

#### 08 · La Forêt des promesses

**Scène commune** — Au matin, un chemin d’épines sépare deux maisons voisines.

- **Élise** — Je pensais que les ronces poussaient à chaque mensonge de Gabriel. Elles atteignaient déjà la fenêtre de ma chambre.
- **Gabriel** — J’avais promis à Élise un jardin sans clôture. Les ronces grandissaient à chaque promesse que je retardais encore.

**Révélation** — La première rose a fleuri à la place du portail démonté.

**Question de personnalisation** — Quelle promesse a fini par devenir une habitude ?

#### 09 · Le Cartographe des brumes

**Scène commune** — Deux cartes de la même île conduisent à des rivages opposés.

- **Élise** — J’ai suivi la ligne d’encre laissée par Gabriel. La mer s’arrêtait au milieu d’un pré et je n’avais jamais eu aussi peur de me noyer.
- **Gabriel** — Sur ma carte, la terre et la mer échangeaient leurs noms au crépuscule. J’avais dessiné pour Élise le chemin que prendrait la côte en se réveillant.

**Révélation** — Le matin, les deux cartes superposées dessinaient une maison sur pilotis.

**Question de personnalisation** — Quel détour vous a conduits jusqu’à un endroit que vous aimez ?

#### 10 · Le Septième Sort

**Scène commune** — Une formule interdite rend la voix à une statue oubliée.

- **Élise** — La statue a dit mon nom avec la voix de Gabriel. Quelle autre part de notre vie la pierre avait-elle conservée ?
- **Gabriel** — J’avais confié à la pierre une seule phrase pour Élise, à prononcer lorsque je n’aurais plus le courage de la dire.

**Révélation** — La statue a pris une grande inspiration et demandé une deuxième chance.

**Question de personnalisation** — Quelle phrase auriez-vous aimé avoir le courage de dire plus tôt ?

### 03 · Polar

Des cercles de repérage, un faisceau elliptique et une empreinte brisée. Deux dépositions, preuves datées et reconstitution finale.

#### 11 · Quai numéro treize

**Scène commune** — À la fermeture de la gare, une valise vide est photographiée deux fois.

- **Élise** — Sur la deuxième photo, on distinguait la manche de Gabriel. Je n’ai rien dit aux enquêteurs. Ce silence est devenu ma première erreur.
- **Gabriel** — J’avais glissé dans la doublure la preuve que Élise se trouvait ailleurs. L’inspecteur ne s’intéressait qu’à la serrure.

**Révélation** — Sur le cliché agrandi, le reflet de la vitre montrait une troisième main.

**Question de personnalisation** — Quel détail d’une photo vous fait sourire alors que personne d’autre ne le remarque ?

#### 12 · La Chambre des échos

**Scène commune** — Un appel est enregistré depuis un hôtel muré depuis dix ans.

- **Élise** — J’ai reconnu le rire de Gabriel sous la sonnerie. La chambre 18 avait pourtant disparu avec tout le dernier étage.
- **Gabriel** — Je testais les archives d’un ancien standard quand la voix de Élise a traversé le fil. Je croyais écouter une bande magnétique.

**Révélation** — Chaque voix venait d’un étage différent, dans deux hôtels qui partageaient le même numéro.

**Question de personnalisation** — Quel bruit reconnaîtriez-vous entre mille ?

#### 13 · Le Verre de trop

**Scène commune** — Trois verres sont posés sur la table dressée pour deux.

- **Élise** — Le rouge à lèvres sur le troisième verre semblait accuser Gabriel. Un détail me retenait. La trace était à l’intérieur.
- **Gabriel** — J’avais placé ce verre entre nous pour que Élise retrouve le signe convenu avec notre témoin. Une empreinte tournée vers la table annonçait un danger.

**Révélation** — À l’intérieur du pied creux, une minuscule photographie montrait la table vue du plafond.

**Question de personnalisation** — Quel geste discret sert de signal entre vous ?

#### 14 · L’Affaire du mercredi

**Scène commune** — Un quotidien paraît le mardi avec une page datée du lendemain.

- **Élise** — Dans la colonne des disparitions, le nom de Gabriel était souligné au crayon. Il me restait une journée pour empêcher l’article de devenir vrai.
- **Gabriel** — J’avais acheté la dernière colonne pour joindre Élise sans passer par notre rédaction. Les autres pages avaient déjà été censurées.

**Révélation** — Les initiales des annonces composaient l’adresse d’une imprimerie clandestine.

**Question de personnalisation** — À quelle date un simple message a-t-il changé vos projets ?

#### 15 · Les Berges sans témoins

**Scène commune** — Une barque revient vide avec deux manteaux secs.

- **Élise** — Le mien était là, soigneusement plié par Gabriel. Quelqu’un avait pris la peine de nous faire disparaître ensemble.
- **Gabriel** — Je voulais que le guetteur voie les manteaux. Pendant qu’il attendrait le courant, Élise pourrait franchir le pont.

**Révélation** — Le guetteur a photographié la barque et manqué les deux silhouettes qui rentraient à pied.

**Question de personnalisation** — Quel vêtement avez-vous un jour échangé ou emprunté ?

### 04 · Science-fiction

Un soleil annelé, une trajectoire précise et deux points d’origine. Journal de bord et message reçu à une époque différente.

#### 16 · Onze minutes de lumière

**Scène commune** — Un message arrive onze minutes avant son émission.

- **Élise** — J’ai reconnu la respiration de Gabriel dans le casque. La dernière fois que je l’avais entendue, le vaisseau quittait à peine la Terre.
- **Gabriel** — L’antenne ne me laissait qu’une seconde de transmission. J’ai choisi le seul bruit que Élise reconnaîtrait même en dormant.

**Révélation** — Pendant onze minutes, deux personnes séparées par une planète ont respiré au même rythme.

**Question de personnalisation** — Quel son pourrait vous rassurer même à des milliers de kilomètres ?

#### 17 · Le Jardin de Mars

**Scène commune** — Une plante terrestre fleurit derrière le hublot d’une serre vide.

- **Élise** — Je pensais que Gabriel avait utilisé notre dernière réserve d’eau pour sauver une fleur. J’ai calculé ce que ce geste allait nous coûter.
- **Gabriel** — Depuis trois mois, je récupérais la buée des vitres. Je voulais offrir à Élise la preuve que nos souffles pouvaient nourrir autre chose que nous.

**Révélation** — Les pétales portaient le sel des nuits passées à regarder la Terre.

**Question de personnalisation** — Quelle petite attention avez-vous patiemment préparée ?

#### 18 · La Mémoire en prêt

**Scène commune** — Un distributeur de souvenirs restitue deux versions du même été.

- **Élise** — Dans ma version, Gabriel ne m’avait jamais vu partir. J’ai demandé au technicien de repasser les dix dernières secondes.
- **Gabriel** — Je suivais le reflet de Élise dans la vitre du train. Le système avait supprimé tous les miroirs pour gagner de la place.

**Révélation** — Les deux archives ont été classées sous la rubrique des regards indirects.

**Question de personnalisation** — Quel regard avez-vous surpris dans le reflet d’une vitre ?

#### 19 · Les Enfants de Saturne

**Scène commune** — Une colonie perd la trace du premier anneau visible depuis son dôme.

- **Élise** — La fenêtre de Gabriel est restée éclairée pendant toute l’éclipse. Je croyais que notre départ était devenu inévitable.
- **Gabriel** — Je réparais le projecteur de l’école. J’avais promis à Élise que les enfants auraient un ciel le jour de la rentrée.

**Révélation** — Le premier anneau est revenu sur le plafond de la classe, un peu trop près des lampes.

**Question de personnalisation** — Quelle vue rêveriez-vous d’offrir à quelqu’un ?

#### 20 · La Station de verre

**Scène commune** — Un sas s’ouvre sur une pièce qui n’existe sur aucun plan.

- **Élise** — Derrière les vitres, je pouvais voir Gabriel répéter les gestes de notre dernier repas. Aucun son ne traversait la paroi.
- **Gabriel** — J’avais enregistré la scène pour apprendre à Élise notre nouvelle langue après la longue traversée. Le premier mot était un geste de la main.

**Révélation** — Dans le dictionnaire de bord, le même geste signifie encore « maison ».

**Question de personnalisation** — Comment dites-vous « chez nous » sans parler ?

### 05 · Aventure maritime

Une mer gravée, un phare et des lignes de houle. Carnet de traversée et récit de la personne restée à terre.

#### 21 · Le Phare des navigateurs

**Scène commune** — Trois éclats remplacent soudain le signal habituel du phare.

- **Élise** — J’ai changé de cap en croyant que Gabriel me signalait un récif. L’eau sous la coque était pourtant claire jusqu’au fond.
- **Gabriel** — Je faisais signe à Élise avec le miroir de la chambre. La lampe du phare s’était éteinte au premier coup de vent.

**Révélation** — Trois éclats signifiaient autrefois que le repas attendait sur la table.

**Question de personnalisation** — Quel signal utilisiez-vous pour dire que vous étiez bien rentré ?

#### 22 · L’Île des orangers

**Scène commune** — Une orange fraîche arrive sur une île où rien ne pousse.

- **Élise** — J’ai imaginé Gabriel sacrifiant notre dernier fruit au courant. J’en ai conservé les pépins dans la poche de ma chemise.
- **Gabriel** — Je jetais une orange à la mer chaque jour depuis la récolte. Je voulais que Élise sache de quel côté soufflait le vent.

**Révélation** — À la saison suivante, les deux rives ont partagé leur première fleur.

**Question de personnalisation** — Quel fruit ou parfum vous rappelle une rive lointaine ?

#### 23 · La Boussole du Sud

**Scène commune** — Une aiguille obstinée désigne un point mobile en pleine mer.

- **Élise** — La boussole de Gabriel indiquait le large jusque dans le port. Je l’ai suivie malgré les plaisanteries de l’équipage.
- **Gabriel** — Sous le cadran, j’avais dessiné pour Élise la route des baleines. Le nord n’avait jamais été une destination pour nous.

**Révélation** — Le bateau a rejoint la migration au premier matin de juin.

**Question de personnalisation** — Quelle direction suivez-vous quand aucun de vous ne veut consulter la carte ?

#### 24 · La Carte du naufrage

**Scène commune** — Les deux moitiés d’une carte sont retrouvées dans le même coffre.

- **Élise** — Sur mon morceau, Gabriel avait effacé le nom du navire. Je pensais lire une confession à chaque pli du papier.
- **Gabriel** — J’avais gratté les lettres pour laisser passer la lumière. Il fallait que Élise regarde les deux feuillets devant le soleil.

**Révélation** — La silhouette d’une embarcation de secours reliait les deux déchirures.

**Question de personnalisation** — Quel objet abîmé contenait un indice que personne ne voyait ?

#### 25 · Les Marées de minuit

**Scène commune** — La mer découvre un escalier de pierre pendant quatre minutes.

- **Élise** — J’ai descendu les marches en suivant les empreintes de Gabriel. À la douzième, les traces se sont arrêtées.
- **Gabriel** — J’attendais Élise dans la niche du mur. J’y avais soustrait au sel un livre de bord que tout le port croyait perdu.

**Révélation** — Le dernier marin à signer ce livre avait donné au village le nom d’un bateau.

**Question de personnalisation** — Quelle découverte n’auriez-vous pu faire qu’à deux ?

### 06 · Comédie romantique

Une enseigne, une table de café et deux tasses dépareillées. Deux versions malicieuses de la même catastrophe.

#### 26 · Le Mariage des voisins

**Scène commune** — Deux inconnus sont placés à la table des anciens fiancés.

- **Élise** — Sur le plan de table, Gabriel avait ajouté un cœur entre nos noms. Je comptais demander des explications avant le dessert.
- **Gabriel** — Je voulais corriger le huit de la table de Élise. Le stylo a fui. J’ai arrangé la tache du mieux que j’ai pu.

**Révélation** — Sur les invitations suivantes, la tache est devenue un emblème officiel.

**Question de personnalisation** — Quand quelqu’un a-t-il essayé de vous présenter maladroitement ?

#### 27 · Le Dernier Croissant

**Scène commune** — À la boulangerie, deux mains saisissent le même sachet.

- **Élise** — Quand Gabriel a proposé de couper le croissant en deux, j’ai eu le tort de répondre que ma moitié serait la plus grande.
- **Gabriel** — J’avais acheté douze croissants pour toute l’équipe. Je cherchais depuis septembre une excuse pour partager mon petit déjeuner avec Élise.

**Révélation** — Les onze autres ont été servis à midi avec un mot d’excuse.

**Question de personnalisation** — Quelle gourmandise avez-vous du mal à partager ?

#### 28 · Une chambre pour personne

**Scène commune** — Dans une auberge, deux réservations disparaissent au même instant.

- **Élise** — J’ai regardé Gabriel discuter à voix basse avec la réception. Je redoutais déjà la traditionnelle chambre avec un seul lit.
- **Gabriel** — Je demandais à la réception de laisser à Élise la dernière chambre. Ma tente était encore dans le coffre.

**Révélation** — La réception leur a confié les clés de deux suites et la garde d’un chien qui refusait de dormir seul.

**Question de personnalisation** — Quel imprévu de voyage a finalement amélioré votre séjour ?

#### 29 · Le Chat du cinquième

**Scène commune** — Un chat rentre avec deux médailles portant deux noms différents.

- **Élise** — Depuis trois mois, Gabriel nourrissait mon chat en l’appelant Socrate. J’estimais que Tartine avait le droit de connaître la vérité.
- **Gabriel** — Je cherchais comment avouer à Élise que Socrate avait une troisième adresse et un compte chez le poissonnier.

**Révélation** — La réunion de copropriété du chat s’est prolongée jusqu’au dîner.

**Question de personnalisation** — Quel animal vous a rapprochés ?

#### 30 · Le Pari du dimanche

**Scène commune** — Deux adversaires arrivent en retard à la finale d’un tournoi de quartier.

- **Élise** — Je pensais avoir semé Gabriel en prenant le raccourci par la pâtisserie. La dernière tarte avait déjà disparu.
- **Gabriel** — J’avais commandé une tarte au nom de Élise. La pâtissière a insisté pour m’aider à écrire le message sans faute.

**Révélation** — Sur la coupe du tournoi, le club a gravé les noms de deux absents et la recette de la tarte.

**Question de personnalisation** — Quelle compétition amicale avez-vous oubliée en cours de route ?

### 07 · Saga familiale

Deux branches d’un même arbre et des anneaux de croissance. Un souvenir ancien contredit par un témoin de la famille.

#### 31 · Le Carnet des dimanches

**Scène commune** — Dans la recette familiale, chaque quantité a été remplacée par une heure.

- **Élise** — J’ai accusé Gabriel d’avoir recopié les notes de travers. Impossible de peser trois heures de farine.
- **Gabriel** — Je notais l’heure à laquelle chaque personne arrivait. Je voulais que Élise retrouve un jour le bruit de la maison pleine.

**Révélation** — La dernière ligne du carnet disait simplement « Servir quand tout le monde est là ».

**Question de personnalisation** — Quel plat annonce pour vous que toute la famille est réunie ?

#### 32 · La Maison bleue

**Scène commune** — Au moment de la vente, une porte peinte apparaît sous le papier du salon.

- **Élise** — Derrière les fleurs de papier, Gabriel avait gardé le souvenir d’une chambre dont personne ne me parlait.
- **Gabriel** — Nous avions dessiné cette porte à la taille de Élise. Chaque été, nous la prolongions de quelques centimètres.

**Révélation** — La maison a changé de mains avec une clause étrange. Laisser grandir la porte.

**Question de personnalisation** — Quel mur porte encore une marque de votre enfance ?

#### 33 · L’Album sans légendes

**Scène commune** — Une photographie montre la même personne à deux âges différents.

- **Élise** — Je croyais que Gabriel avait collé un autre visage sur la photo de classe. Les yeux étaient exactement les miens.
- **Gabriel** — J’avais placé devant l’objectif le portrait que Élise me demandait de retrouver. La vitre a fait le reste.

**Révélation** — Au dos, une écriture ancienne demandait aux descendants de refaire le même portrait tous les vingt ans.

**Question de personnalisation** — Qui devrait apparaître sur une photo de plusieurs générations ?

#### 34 · Les Valises du retour

**Scène commune** — Une malle de voyage ne contient que des clés de maisons disparues.

- **Élise** — J’ai demandé à Gabriel pourquoi nous conservions toutes ces clés inutiles. Le métal pesait plus lourd que mes livres.
- **Gabriel** — Chaque fois que Élise secouait le trousseau, je reconnaissais le bruit de notre ancienne porte. Je ne savais pas comment le lui expliquer.

**Révélation** — Ils ont suspendu les clés au-dessus du seuil. Désormais la maison annonçait elle-même les retours.

**Question de personnalisation** — Quelle clé avez-vous gardée après un déménagement ?

#### 35 · Les Pommes de novembre

**Scène commune** — Le dernier arbre d’un verger porte cinq variétés de pommes.

- **Élise** — Je pensais que Gabriel retardait la coupe de l’arbre par entêtement. Nous n’avions même plus de panier.
- **Gabriel** — J’avais greffé une branche de chaque jardin que Élise avait connu. Un pommier était plus facile à transporter que cinq adresses.

**Révélation** — La récolte a tenu dans un seul plat, chaque quartier d’un autre pays.

**Question de personnalisation** — Quel parfum de fruit vous rappelle une maison précise ?

### 08 · Gothique

Un vitrail brisé, un clocher et la silhouette d’une lune pâle. Journal intime, maison incertaine et indices matériels.

#### 36 · La Locataire du miroir

**Scène commune** — Chaque soir, une fenêtre de plus apparaît dans le miroir du couloir.

- **Élise** — Dans la treizième fenêtre, Gabriel me faisait signe de sortir. Je n’avais pas encore compris de quel côté de la vitre.
- **Gabriel** — Je comptais les bougies que Élise allumait près de la glace. À la treizième, une porte s’est dessinée derrière moi.

**Révélation** — Au matin, il ne restait qu’une fenêtre et deux traces de main sur la buée.

**Question de personnalisation** — Quelle pièce de maison vous a toujours paru un peu étrange ?

#### 37 · La Robe de cendre

**Scène commune** — Une robe exposée sous verre se couvre de poussière à chaque anniversaire.

- **Élise** — J’ai trouvé le nom de Gabriel brodé à l’intérieur de la manche. Les fils avaient la couleur de mes cheveux.
- **Gabriel** — Je raccommodais le vêtement pour que Élise puisse enfin lire les lettres tracées à l’envers dans la doublure.

**Révélation** — La dernière initiale a ouvert le fermoir d’une boîte à musique vide.

**Question de personnalisation** — Quel vêtement de famille aimeriez-vous retrouver ?

#### 38 · L’Heure des corbeaux

**Scène commune** — Des oiseaux déposent chaque matin un bouton noir sur un seuil de pierre.

- **Élise** — J’ai compté les boutons manquants de la veste de Gabriel. Il en restait un seul et le jour se levait déjà.
- **Gabriel** — Je payais les oiseaux avec le seul trésor dont je disposais. Ils devaient montrer à Élise la route du vieux refuge.

**Révélation** — Le dernier bouton a roulé sous la porte. De l’autre côté, un feu venait de prendre.

**Question de personnalisation** — Quel petit objet ramassé en chemin vous a servi de repère ?

#### 39 · Le Piano fermé

**Scène commune** — Une touche s’enfonce chaque nuit sous le couvercle verrouillé.

- **Élise** — Je soupçonnais Gabriel d’avoir dissimulé un mécanisme dans le mur. Le son me suivait jusque dans le jardin.
- **Gabriel** — J’avais gardé la petite clé pour Élise. Depuis l’enterrement, le meuble me semblait de plus en plus léger.

**Révélation** — Quand ils ont ouvert le piano, un merle a déployé ses ailes entre les cordes.

**Question de personnalisation** — Quelle musique évoqueriez-vous seulement par une sensation ou un lieu ?

#### 40 · Les Saints de papier

**Scène commune** — Une chapelle de papier prend feu sans se consumer.

- **Élise** — Le visage de Gabriel apparaissait dans le vitrail chaque fois que je soufflais sur les flammes.
- **Gabriel** — J’éclairais les fenêtres par-dessous pour que Élise retrouve le chemin du souterrain. La dernière marche avait disparu.

**Révélation** — Le papier déplié est devenu un plan de la maison telle qu’elle serait dans cent ans.

**Question de personnalisation** — Quel plan dessiniez-vous autrefois de mémoire ?

### 09 · Voyage temporel

Des horloges emboîtées et une diagonale qui inverse le sens de lecture. Dates décalées, lettres retardées et boucle causale.

#### 41 · Le Mercredi supplémentaire

**Scène commune** — Le calendrier affiche deux fois la même journée.

- **Élise** — Au deuxième petit déjeuner, j’ai demandé à Gabriel de refaire la plaisanterie de la veille. Personne n’a souri.
- **Gabriel** — J’avais dépensé ma journée de réserve pour entendre à nouveau la réponse de Élise. J’avais oublié de mémoriser la question.

**Révélation** — Le jeudi, ils ont laissé une place vide au milieu de la semaine.

**Question de personnalisation** — Quel mercredi ordinaire aimeriez-vous revivre ?

#### 42 · Le Timbre de 2084

**Scène commune** — Une lettre ancienne porte un timbre qui ne sera imprimé que dans soixante ans.

- **Élise** — J’ai reconnu l’écriture de Gabriel sous la date impossible. Le papier sentait encore l’encre de notre bureau.
- **Gabriel** — J’avais demandé à la poste de remettre la lettre à Élise au moment exact où ce souvenir commencerait à s’effacer.

**Révélation** — La réponse a été distribuée le matin même où les deux correspondants ont appris à écrire.

**Question de personnalisation** — Quel message mérite d’être lu dans vingt ans ?

#### 43 · Dix secondes à Vienne

**Scène commune** — Une horloge recule de dix secondes à chaque porte franchie.

- **Élise** — J’ai regardé Gabriel traverser le salon une centaine de fois. Nous risquions de rater le dernier tramway.
- **Gabriel** — J’essayais de revenir à l’instant où Élise avait perdu une bague. Il me manquait encore trois portes.

**Révélation** — La bague était restée dans la poche du manteau qu’ils avaient laissé au vestiaire.

**Question de personnalisation** — Quel objet avez-vous cru perdre avant de le retrouver tout près ?

#### 44 · La Gare de demain

**Scène commune** — Un quai reçoit les voyageurs dans l’ordre inverse de leur départ.

- **Élise** — Au bout du quai, Gabriel agitait un journal daté du lendemain. Je croyais que nous avions raté toute une année.
- **Gabriel** — J’avais acheté le journal pour connaître la météo du jour où Élise voudrait enfin partir. La page des prévisions était blanche.

**Révélation** — Sur la page blanche, ils ont tracé ensemble le plan d’une ville qui n’existait pas encore.

**Question de personnalisation** — Quelle ville auriez-vous pu habiter ensemble ?

#### 45 · Le Musée de nos erreurs

**Scène commune** — Une vitrine présente les conséquences d’un choix jamais fait.

- **Élise** — Je lisais le cartel à voix basse quand Gabriel en a barré le dernier mot. C’était le seul qui me semblait juste.
- **Gabriel** — Je remplaçais le mot « jamais » par « bientôt ». Il fallait que Élise remarque la porte ouverte derrière la vitrine.

**Révélation** — Le musée a fermé pour une raison inédite. Les visiteurs emportaient toutes les possibilités exposées.

**Question de personnalisation** — À quelle décision donneriez-vous une seconde chance ?

### 10 · Aventure familiale

Une carte pliée, une rivière et un campement vu du ciel. Deux explorateurs, un indice à partager et une résolution douce.

#### 46 · La Cabane de la Lune

**Scène commune** — Une échelle de corde tombe du ciel au milieu du jardin.

- **Élise** — J’ai tiré sur la corde et entendu Gabriel éclater de rire au-dessus du pommier. J’ai tout de suite pensé à une farce.
- **Gabriel** — Depuis la cabane, j’essayais d’expliquer à Élise que la Lune avait laissé tomber son échelle et qu’il faudrait la lui rendre.

**Révélation** — Ils ont rangé la corde dans le tiroir des objets trouvés. La Lune est venue la chercher en chaussettes.

**Question de personnalisation** — Quelle farce douce racontez-vous encore en famille ?

#### 47 · Le Volcan de poche

**Scène commune** — Une montagne miniature se met à fumer dans une boîte à biscuits.

- **Élise** — J’ai apporté un verre d’eau. Gabriel a poussé un cri qui a fait trembler les petites maisons au pied du volcan.
- **Gabriel** — J’avais promis aux habitants de la boîte que Élise les aiderait à préparer leur première fête des lanternes.

**Révélation** — La fumée venait de cent minuscules bougies. Le volcan fêtait ses mille ans.

**Question de personnalisation** — Quel anniversaire avez-vous improvisé avec presque rien ?

#### 48 · Le Train des peluches

**Scène commune** — Au réveil, tous les jouets ont fait leurs bagages.

- **Élise** — J’ai trouvé deux billets sous mon oreiller. Gabriel avait même préparé une valise pour le lapin qui n’avait qu’une oreille.
- **Gabriel** — J’avais laissé à Élise le choix de la destination. Le lapin rêvait d’entendre la mer avec la seule oreille qui lui restait.

**Révélation** — Ils ont pris la ligne bleue. Au dernier arrêt, la mer écoutait déjà les passagers.

**Question de personnalisation** — Quel jouet aurait mérité sa propre valise ?

#### 49 · Le Voleur de couleurs

**Scène commune** — Un arc-en-ciel apparaît en noir et blanc au-dessus de l’école.

- **Élise** — Dans la trousse de Gabriel, j’ai trouvé un morceau de ciel bleu. Il était encore tout mouillé.
- **Gabriel** — Je mettais les couleurs à sécher pour que Élise puisse les accrocher de nouveau après la pluie. Le jaune éternuait sans arrêt.

**Révélation** — Cette année-là, les enfants ont ajouté une huitième couleur pour faire plaisir au jaune.

**Question de personnalisation** — Quelle couleur inventeriez-vous pour un jour heureux ?

#### 50 · Les Cartes de la nuit

**Scène commune** — Un jeu de cartes laisse apparaître des constellations inconnues.

- **Élise** — Je pensais que Gabriel avait inventé de nouvelles règles pour gagner. Toutes mes étoiles glissaient vers le bord de la table.
- **Gabriel** — J’orientais les cartes vers la fenêtre. Je voulais que Élise voie le chemin que les étoiles prenaient pour rentrer chez elles.

**Révélation** — Ils ont gardé une carte blanche pour dessiner les prochaines étoiles de passage.

**Question de personnalisation** — Quelle étoile porterait le nom de votre aventure ?
