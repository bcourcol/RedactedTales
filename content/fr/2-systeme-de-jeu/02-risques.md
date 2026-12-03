---
title: 2.2 Risques
tags:
  - agent
  - narrator
---
Le *risque* est le deuxième pilier des règles de ~~Redacted Tales~~. Il s'agit d'une action d'espionnage : 
- à l'issue incertaine 
- qui peut avoir un impact significatif sur la partie

>[!example]
>**Pas un risque** : 
>- *issue ni incertaine, pas d'impact significatif* : acheter un ticket de bus, entrer dans un lieu public. 
>- *issue incertaine, pas d'impact significatif* : fouiller un endroit qui n'a rien à voir avec l'intrigue, jouer aux fléchettes seul dans sa chambre.
>- *issue certaine, impact significatif* : action impossible (force surhumaine, négociation irréaliste), ou au contraire évidente (un Service payé au prix)
>
>**Un risque** :  une filature (Secret), convaincre un garde de laisser passer (Influence), forcer une serrure sous pression (Violence), fouiller le bureau d’un directeur pendant qu’il déjeune (Secret ou Influence selon l’approche).

# Déroulement d'un risque

1. L'agent explique quel genre d'action il souhaite faire
2. Le Narrateur annonce si c'est un risque, et de quel type (Violence, Influence, Secret). Un risque ne peut pas être de deux types différents, en cas de doute, le Narrateur décide de la vertu la plus appropriée.
3. L'agent parie un jeton du type correspondant
4. L'agent et le Narrateur font le total T des avantages moins les désavantages (voir ci-dessous). 
5. Le seuil du risque est égal à 9 - T.
6. L'agent tire une carte pour résoudre le risque. Pour réussir, le résultat doit être supérieur au seuil. 
7. La carte tirée est écartée du paquet pour le reste de la session.

## Résultat 

- As : **réussite critique**. L'agent gagne un jeton de confiance en plus de récupérer son jeton.
- Supérieur strictement au seuil : **réussite**. L'agent récupère son jeton.
- Egal au seuil : **sur le fil**. L'agent réussit son action mais perd son jeton.
- Inférieur au seuil : **échec**. L'agent perd son jeton.
- Joker : **échec critique**. L'agent perd son jeton, plus un jeton supplémentaire de confiance.

A titre d'information le tableau ci-dessous présente la probabilité cumulée de réussir un risque en fonction du seuil.

| Carte      | Proba cumulée (%) |
| ---------- | ----------------- |
| As (14)    | 7,4               |
| Roi (13)   | 14,8              |
| Dame (12)  | 22,2              |
| Valet (11) | 29,6              |
| 10         | 37                |
| 9          | 44,4              |
| 8          | 51,8              |
| 7          | 59,2              |
| 6          | 66,6              |
| 5          | 74                |
| 4          | 81,4              |
| 3          | 88,8              |
| 2          | 96,2              |
| Joker      | 100               |
# Modificateurs de seuil

>[!important]
>Au delà des modificateurs listés ci-dessous, le Narrateur peut toujours et à sa discrétion ajouter des avantages ou des désavantages liés à la situation ou à l'environnement.
## Avantages

Les avantages permettent de baisser d'un degré le seuil de réussite. Les avantages sont cumulatifs, et doivent être déclarés avant de tirer la carte. L'agent doit expliquer en quoi la source d'avantage s'applique à la situation, et le Narrateur valide. 

Sources d'avantages :
- [[01-vis|Jeton]] du type du risque : +2. Tout jeton additionnel utilisé pour obtenir un avantage est perdu, quelque soit le résultat du test.
- [[06-traits|Traits]] positifs
- [[08-etats|Etats]] positifs
- [[05-couverture|Couverture]]
- [[04-role|Rôle]]
- [[04-materiel#Matériel et risques|Matériel]] de soutien et/ou de qualité
- [[02-caracteristiques#Nom de code|Nom de code]]
## Désavantages 

Idem dans le sens inverse : 

- [[06-traits|Traits]] négatifs
- [[08-etats|Etats]] négatifs
- Matériel de mauvaise qualité ([[04-materiel#Camelote|Camelote]])

>[!example]
> Velvet Reverb (Ingénieur, traits positifs : Compétent, Technicien, Progressiste, traits négatifs Franc, Crédule, Chétif) cherche à ouvrir la porte d'un bureau.
> 
> Il peut parier un jeton de Violence et tenter de forcer la porte.  
>- Avantage : il possède une hache (matériel de soutien) : +1.
>- Désavantage : Chétif  : -1.
>
>T = 1 - 1 = 0, donc le seuil est de 9.
>
> Il peut sinon essayer de parier un jeton de Secret pour crocheter la serrure.
> - Avantages : il possède un kit de crochetage (matériel nécessaire), est technicien (+1 pour du matériel adapté), il est ingénieur (+1) compétent (+1) : +3
> - Désavantages : le Narrateur informe qu'il s'agit d'une serrure sécurisée : -1
> 
>T = 3 - 1 = 2, donc le seuil est de 7.

## Risque antagoniste 

Un Risque est dit "antagoniste" si l'agent s'oppose d'une manière ou d'une autre à un ou plusieurs PNJ (ou même agents).

La différence de score de VIS avec le PNJ compte comme autant d'avantages ou de désavantages pour l'agent. Si plusieurs PNJ se liguent contre l'agent, leurs scores sont additionnés. 

>[!important]
>La Violence se compare à la Violence et l'Influence se compare au Secret (et inversement).

>[!attention]
Le jeton parié n'est pas compté dans le score de VIS de l'agent.

Les autres avantages de l'antagoniste, comme le matériel, sont décomptés comme des désavantages pour l'agent et vice-versa.

>[!example]
>Black Eye (Agent de terrain, traits positifs Bagarreur, Athlétique, Précis) neutralise en silence un garde ennemi (silhouette 2/1/1). Elle a 4 jetons de Violence, en parie 1 et en garde 3. Le jeton parié n’est pas compté dans le VIS.
>- Violence : 3 (Black Eye) contre 2 (garde). La différence est de +1, donc 1 avantage pour l’agent.
>- Trait : Bagarreur (corps à corps) : +1.
>T = +2, donc le seuil est de 7. Elle tire un Valet (11) : le garde est neutralisé. 
>
>Même risque, sens inverse (Influence contre Secret) : Spectre (2 jetons d’Influence après son pari) cherche à tirer des informations d'un maître espion ennemi (Secret 5). L’écart donne donc 3 désavantages. Spectre n’a aucun trait qui s’applique, donc T = -3 et le seuil est de 12. Il lui faut un Roi ou un As, et un 8 ne suffit pas. Le Narrateur peut proposer des alternatives : un levier, de l’argent (matériel de soutien) ou un jeton supplémentaire pour gagner des avantages.

## Modificateurs de risque antagoniste d'influence

Les risque antagonistes d'influences peuvent être soumis à des modificateurs spéciaux en fonction de la situation : 
- [[03-argent#Négociations|négociations pécuniaires]]
- [[07-levier#Exploiter une faille|exploitation d'une faille]]
- [[02-caracteristiques#Indics déjà recrutés|indic déjà recruté par une autre agence]]
# Règles spéciales

## Risque réactionnel 

Il s'agit d'un risque, le plus souvent antagoniste, imposé par le Narrateur à l'agent. **Un agent n'a pas à parier de jeton** pour entrer dans un risque réactionnel. Il ne peut donc pas en perdre, sauf un jeton de confiance en cas d'échec critique.

>[!example]
>**Violence** : Red Velvet se fait tirer dessus par un espion ennemi. Elle plonge à couvert et fait un risque réactionnel de Violence.
>**Influence** : Quelqu'un prend en La Flèche en filature. Ce dernier fait un risque réactionnel d'Influence pour déterminer s'il s'en rend compte ou non.
>**Secret** : Spectre entre dans un entrepôt de nuit. Le lieu lui paraissait désert, mais il un garde est surgit à un détour. Il doit faire un risque réactionnel de Secret pour rester dissimulé.

## Tentation

Un agent peut invoquer la tentation d'un PNJ pour réussir automatiquement un risque antagoniste d'Influence. 
