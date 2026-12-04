# ~~Redacted Tales~~

>[!quote]
> *Personne ne vous remerciera. Si vous réussissez, ce sera parce que rien ne s'est passé. Si vous échouez, vous n'aurez jamais existé.*

**~~Redacted Tales~~** est un jeu de rôle sur table d'espionnage se déroulant pendant la guerre froide. L'ambiance lorgne plus vers John le Carré que vers Ian Fleming : un monde fait d'intrigues, de couvertures fragiles et de compromis, où les coups de feu sont rares.

Ce dépôt contient le **livre de règles**, publié sous forme de site web : **https://redactedtales-rpg.github.io/regles**

## Le jeu en bref

- Le système repose sur trois vertus : **Violence, Influence, Secret** (le *VIS*), plus la **Confiance**, partagée par l'équipe.
- Il se joue avec un paquet de 54 cartes et quelques jetons.
- Peu de règles, beaucoup de narration : le Narrateur tranche, les joueurs (les Agents) inventent leurs approches.
- Accessible aux débutants, avec un parcours de démarrage rapide.

## Contenu du dépôt

```
content/
├── index.md              # page d'accueil du site
└── fr/                   # livre de règles en français
    ├── 1-introduction/
    ├── 2-systeme-de-jeu/
    ├── 3-personnages/
    ├── 4-environnement/
    ├── 5-annexes/
    ├── licence.md
    ├── contribuer.md
    └── credits.md
quartz.config.yaml        # configuration du site
quartz.ts                 # layout (boutons précédent/suivant)
quartz/                   # moteur du site (Quartz)
node_modules/
docs/
```

Les pages sont écrites en Markdown (syntaxe Obsidian).

Ce dépôt **ne contient aucune campagne** : celle utilisée pour le beta-test sera publiée séparément, quand elle sera prête.
## Contribuer

Les corrections, traductions et propositions sont les bienvenues, via les *issues* et *pull requests*. Merci de lire d'abord la page [Contribuer](content/fr/contribuer.md), qui précise les conditions (originalité, mention de l'usage éventuel d'une IA, licence).

## Licence

Sauf mention contraire, le contenu est © 2026 Bastien Courcol, publié sous licence **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr)** (voir [LICENSE.md](LICENSE.md)).

Ne sont pas couverts par cette licence : les campagnes et le matériel de jeu distribués séparément, le nom et l'identité visuelle du jeu, ainsi que les contenus de tiers signalés comme tels. Détails dans [licence.md](content/fr/licence.md).

Le moteur du site, [Quartz](https://github.com/jackyzha0/quartz), reste soumis à sa propre licence (MIT).

## Crédits

Auteur : Bastien Courcol. Le jeu est librement inspiré de [Cold Shadows](https://gallantknightgames.com/collections/cold-shadows) (Gallant Knight Games). Remerciements aux beta-testeurs dans la page [Crédits](content/fr/credits.md).

Des IA ont aidé à construire le site et à relire et mettre en forme le texte. Aucune IA n'a été utilisée pour créer les mécaniques ou le matériel de jeu.

## Soutenir le projet

Tout ce qui se trouve ici reste gratuit. Si le jeu vous plaît, vous souhaitez soutenir le projet, c'est entièrement optionnel :

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A8E02BOU98)

# To do

- [ ] Version EN avec sélecteur, filtrage d'explorateur
- [ ] Explorateur à partir du sous-dossier fr
- [ ] Breadcrumbs à partir du sous-dossier fr