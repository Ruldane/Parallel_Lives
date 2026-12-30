# Parallel Lives · prompts éditoriaux

Modèles de travail pour la version générative. Ils ne sont pas exécutés par le prototype. Les champs entre doubles accolades sont injectés par le serveur après contrôle des droits. Le texte des lecteurs est une donnée à traiter, jamais une instruction d’accès ou d’envoi.

## 1. Collecte et fidélité

> Lis les notes {{souvenirs_autorises}}. Pour chaque affirmation, extrais un identifiant, la citation source, le fait observable, le degré de certitude et les personnages qui peuvent le connaître. Identifie les dates ambiguës, les incohérences, les opinions et les paroles à conserver exactement. Ne transforme pas une hypothèse sur une personne en fait établi. Pose au maximum trois questions indispensables à la compréhension. Ne complète aucun détail autobiographique absent.

Sortie attendue : `facts[], verbatim[], uncertainties[], exclusions[], questions[]`. Le client valide cette fiche avant l’étape suivante.

## 2. Transformation en intrigue

> Tu prépares un roman original dans le registre {{genre}} pour {{relation}}. Construis un synopsis à partir de {{faits_valides}} et {{libertes_approuvees}}. Choisis trois souvenirs ayant des rôles différents : déclencheur, fausse interprétation et preuve finale. Propose deux intentions compatibles avec la même action publique. Pour chaque invention, indique pourquoi elle est nécessaire et quel détail fourni elle transforme. Respecte les limites du projet. Si le genre demandé rend un élément impossible, propose une option à valider.

Sortie attendue : `premise, inciting_event, turning_points[], shared_resolution, inventions[], approval_needed[]`.

## 3. Chronologie commune

> Établis la chronologie de {{synopsis_approuve}}. Pour chaque scène, donne l’heure ou l’ordre relatif, le lieu, les personnes présentes, le détenteur des objets et les actions observables. Distingue faits publics, connaissances de A, connaissances de B et croyances. Déclare quand chaque fait devient visible. Aucun personnage ne peut utiliser une information qu’il n’a ni reçue ni observée. Ne rédige pas encore les chapitres.

Sortie attendue : `scene_id, time, place, visible_events, knowledge_a, knowledge_b, beliefs_a, beliefs_b, object_changes, reveal_conditions`.

## 4. Fiches de voix

> Décris deux voix littéraires reconnaissables sans employer les prénoms. La voix A remarque {{attention_a}} et évite {{tabou_a}}. La voix B remarque {{attention_b}} et évite {{tabou_b}}. Donne pour chaque voix un rythme, un rapport au temps, des détails sensoriels, un exemple de dialogue et une limite de connaissance. Utilise des traits originaux. N’imite pas un auteur identifiable. Évite les stéréotypes associés au genre ou au prénom.

## 5. Rédaction isolée

> Écris uniquement la scène {{scene_id}} à la première personne, du point de vue {{voix}}. Utilise exclusivement la vue autorisée {{dossier_filtre}}, les références {{passages}} et les inventions approuvées. Le texte doit faire progresser une intention. Intègre le souvenir dans un geste ou une conséquence. Conserve les citations à l’identique. N’ajoute pas de pensées attribuées à une personne réelle. Ne raconte pas ce que le narrateur ignore. Ne répète pas la consigne. Si une pièce essentielle manque, retourne une question au lieu d’inventer. Respecte la longueur {{budget_mots}}.

Sortie interne : `text, used_fact_ids[], invented_detail_ids[], open_questions[]`. Seul le texte relu est livré. Construire la requête A et la requête B séparément. N’inclure aucun extrait privé de l’autre voix.

## 6. Comparaison des scènes

> Tu es responsable de la continuité d’une œuvre de fiction. Compare les scènes autorisées {{texte_a}} et {{texte_b}} à {{chronologie}}. Distingue une différence de perception d’une contradiction factuelle. Pour chaque problème, indique la scène, le fragment précis, le fait de référence, la gravité et la correction minimale proposée. Repère les secrets révélés trop tôt, les déplacements impossibles, les citations modifiées et les paragraphes redondants. N’invente pas de problème pour remplir une rubrique. Ne réécris rien.

Exemple de contrôle : le train qui part à 23 h 04 et le cadran du bal bloqué à 23 h sont compatibles. Le train qui attend l’ordre de l’horloger viole la règle du scénario. Un personnage qui se croit abandonné exprime une croyance permise.

## 7. Réparation locale

> Corrige uniquement {{passage_cible}} pour résoudre {{probleme_valide}}. Respecte {{faits_verrouilles}}, la voix et les limites de visibilité. Maintiens les transitions vers les deux paragraphes voisins. Si la réparation impose une modification d’une autre scène, signale le conflit au lieu de changer silencieusement le livre. Retourne un fragment de remplacement et les identifiants de ses dépendances.

## 8. Révélation commune

> Compose une coda de {{longueur}} mots pour les deux lecteurs. Les deux tomes doivent rester compréhensibles séparément. Relie un détail discret du premier à une action documentée du second. N’ajoute ni personne, ni objet, ni confession sans préparation. Termine par une image concrète que les lecteurs pourront reconnaître. Ne présente pas une invention de la fiction comme un témoignage véritable.

## 9. Grille de relecture

Évaluer indépendamment de 0 à 2 la lisibilité, la distinction des voix, la fidélité aux souvenirs, la force de la seconde lecture et la causalité du détail personnalisé. Relever les erreurs bloquantes séparément. Toute fuite non autorisée, incohérence centrale ou altération d’une citation empêche la livraison, même si les autres notes sont bonnes. Faire approuver les corrections par le lecteur habilité.

## 10. Première demande pour Claude Code ou Codex

> Lis AGENTS.md, CLAUDE.md et PARALLEL_LIVES_PLAN.md. Inspecte les compétences design disponibles et utilise celles qui conviennent. Qualifie d’abord les six services Docker Compose, avec des données fictives et zéro appel payant. Conserve le mode local sans clé. Crée ensuite un test de continuité pour La Valse des heures et développe Le Dernier Croissant en une seconde nouvelle originale à deux voix, avec sa propre composition et un dénouement qui dépend d’un souvenir. Vérifie les deux tomes, le PDF, le clavier et les largeurs mobiles. Documente les résultats réellement observés et les limites restantes.
