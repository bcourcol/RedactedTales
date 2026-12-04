---
title: Résumé des règles
draft: false
tags:
  - quick-start
  - agent
---
L'essentiel pour suivre l'action autour de la table. Le détail se trouve dans les chapitres liés.

# Le VIS

Les jetons servent à prendre des [[#Les risques|risques]]. Détail : [[01-vis|VIS]]

| Jeton         | Usage                                                               |
| ------------- | ------------------------------------------------------------------- |
| **Violence**  | Combat, intimidation physique, actions athlétiques, endurance, soin |
| **Influence** | Persuasion, séduction, négociation, perception, fouille, recherche  |
| **Secret**    | Filature, infiltration, dissimulation, bluff, sang-froid            |

La **Confiance** est une réserve commune à l'équipe (au départ, un jeton par joueur).

- Un jeton de Confiance remplace n'importe quel autre jeton, mais il est **toujours consommé**.
- Il sert aussi à emprunter les ressources de l'antenne.

## Gagner des jetons

| Quand                   | Gain                        |
| ----------------------- | --------------------------- |
| Chaque aube             | 1 jeton du type de son rôle |
| Une demi-journée dédiée | 1 jeton au choix            |
| Réussite critique       | 1 jeton de Confiance        |
| Développer l'antenne    | 1 jeton de Confiance        |

Le nombre de jetons d'un agent est plafonné par son [[03-experience|expérience]].

# Les risques

Détail : [[02-risques|Risques]]

>[!important]
Un **risque** est une action à l'issue incertaine et qui peut peser sur la partie.

1. Décrire son action.
2. Le Narrateur annonce le type : Violence, Influence ou Secret.
3. Parier un jeton de ce type.
4. Compter **T = avantages − désavantages**.
5. Calculer le **seuil = 9 − T**.
6. Tirer une carte. Elle est écartée jusqu'à la fin de la session.

## Résultat

| Carte                  | Résultat                        | Jeton parié |
| ---------------------- | ------------------------------- | ----------- |
| **As**                 | Réussite critique, +1 Confiance | Récupéré    |
| **Au-dessus du seuil** | Réussite                        | Récupéré    |
| **Égale au seuil**     | Réussite sur le fil             | Perdu       |
| **Sous le seuil**      | Échec                           | Perdu       |
| **Joker**              | Échec critique, −1 Confiance    | Perdu       |
## Avantages et désavantages

|Avantages (+1 chacun)|Désavantages (−1 chacun)|
|---|---|
|Trait positif|Trait négatif|
|Nom de code|Faiblesse|
|Rôle|État négatif|
|Couverture|Matériel de camelote|
|État positif|Matériel sophistiqué sans formation|
|Matériel de soutien|Situation (au choix du Narrateur)|
|Matériel de qualité||
|Situation (au choix du Narrateur)||

- **Jeton supplémentaire : +2.** Il est perdu quel que soit le résultat.
- Le matériel simplement **nécessaire** (une arme pour tirer) ne donne aucun avantage.

## Risque antagoniste

Quand un PNJ s'oppose à l'action, on compare les scores :

- **Violence contre Violence**
- **Influence contre Secret**, et inversement

L'écart donne autant d'avantages (en faveur de l'agent) ou de désavantages (en faveur du PNJ). Le jeton parié ne compte pas dans le score de l'agent. Plusieurs PNJ ligués additionnent leurs scores.

## Risque réactionnel

Imposé par le Narrateur (esquiver, remarquer, rester caché). **Aucun jeton à parier.** Seul un échec critique coûte un jeton de Confiance.

# Combat

Détail : [[04-combat|Combat]]

- **Initiative** : par ordre décroissant de Violence (jetons pour un agent, score de Violence pour un PNJ). Elle est recalculée à chaque tour. Égalité : pile ou face. Une attaque surprise est réalisée toujours en premier.
- **À son tour** : une action (généralement attaquer parfois se déplacer, fuir, recharger, manipuler un objet).
- **Attaquer** : risque de Violence antagoniste. En cas de réussite, le PNJ ciblé est mis hors jeu.
- **Être attaqué** : risque réactionnel de Violence. En cas d'échec, généralement une blessure.

# États

Détail : [[08-etats|États]]

| État           | Effet                                                               |
| -------------- | ------------------------------------------------------------------- |
| **Blessé**     | Désavantage sur tous les risques                                    |
| **Fatigué**    | Désavantage en Violence (pas de demi-journée de sommeil sur 24 h)   |
| **Brumeux**    | Désavantage en Influence                                            |
| **Fébrile**    | Désavantage en Secret                                               |
| **Galvanisé**  | Avantage en Violence                                                |
| **Focalisé**   | Avantage en Influence                                               |
| **Impassible** | Avantage en Secret                                                  |
| **Compromis**  | Désavantage en Influence et en Secret, jusqu'à la fin de l'aventure |

- Trois intensités : normal, **très**, **extrêmement**. Les effets se cumulent.
- Un cran de plus sur un état négatif déjà extrême : mort ou hors jeu.
- Une blessure se soigne auprès d'un médecin ou d'un service de soins.

# Pouvoirs des rôles

**Une fois par jour**, contre un jeton du type du rôle. Détail : [[04-role|Rôle]]

| Rôle              | Jeton     | Pouvoir                                                     |
| ----------------- | --------- | ----------------------------------------------------------- |
| Agent de terrain  | Violence  | Repiocher après un échec en Violence                        |
| Commandant        | Violence  | Un avantage au prochain risque des agents agissant ensemble |
| Médecin           | Violence  | Ajouter ou retirer un état à un agent                       |
| Officier traitant | Influence | Repiocher après un échec en Influence                       |
| Agent de liaison  | Influence | Gagner un jeton de Confiance                                |
| Analyste          | Influence | Obtenir la réponse à une question oui/non                   |
| Clandestin        | Secret    | Repiocher après un échec en Secret                          |
| Pilote            | Secret    | Repiocher après un échec à un risque réactionnel            |
| Ingénieur         | Secret    | Créer du matériel custom                                    |

# Le temps

Détail : [[05-temps|Temps]]

|Moment|Horaire|Durée|
|---|---|---|
|Aube|05h-07h|Courte : jeton de rôle et frais quotidiens|
|Matin|07h-12h|Longue|
|Midi|12h-14h|Courte|
|Après-midi|14h-19h|Longue|
|Soir|19h-00h|Longue|
|Nuit|00h-05h|Longue : aucun gain de jeton, agir rend fatigué le lendemain|

Un moment court permet une discussion ou une action brève. Une **demi-journée** désigne le matin, l'après-midi ou le soir.

# Leviers et mémento

Détail : [[07-levier|Leviers]]

- **Tentation** d'un PNJ : en échange d'une contrepartie (jamais de l'argent), réussite automatique d'**un seul** risque d'Influence. Une promesse non tenue se paie.
- **Faille** d'un PNJ : chantage, +4 avantages à un risque d'Influence. Après une réussite, le bonus baisse de 1. Après un échec, le PNJ se retourne et la faille devient inutilisable.
- **Votre mémento** trouvé par un autre agent : un cran de Compromis. Trouvé par un PNJ : enquête de contre-espionnage.

# Contre-espionnage

Détail : [[06-contre-espionnage|Contre-espionnage]]

Au déclenchement de l'enquête puis à chaque début de journée : risque réactionnel antagoniste de **Secret** contre l'enquêteur, avec 3 désavantages s'il détient le mémento.

|Résultat|Effet|
|---|---|
|Réussite critique|Enquête abandonnée|
|Réussite|L'enquête n'avance pas|
|Échec|+1 cran de Compromis|
|Échec critique|+1 cran de Compromis et un enquêteur plus influent|

L'enquête s'arrête aussi si l'enquêteur est neutralisé ou si elle est enterrée.

# Antenne et ressources

Détail : [[02-antenne|Antenne]]

|Action|Confiance|
|---|---|
|Ajouter un moyen à l'antenne (ex. recruter dans les services un nouvel indic)|+1|
|S'approprier une ressource (argent de la caisse noire, matériel, véhicule)|−1|
|Emprunter une ressource|−1, rendu à la restitution si elle reste utilisable|
|Perdre ou détruire un moyen (planque démasquée, contact mort)|−1|

- Un **service** payé au prix n'est pas un risque. Négocier le tarif en est un, voir [[03-argent|Argent]].
- **Recruter un indic** : en le convainquant (argent et risque d'Influence, ou sa tentation) ou en le contraignant (intimidation, chantage, bluff). Voir [[02-caracteristiques#Recrutement|Recrutement]].