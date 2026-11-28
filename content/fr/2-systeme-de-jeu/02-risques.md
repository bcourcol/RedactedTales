---
title: Risques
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
- [[05-traits|Traits]] positifs
- [[06-etats|Etats]] positifs
- [[04-couverture|Couverture]]
- [[03-role|Rôle]]
- [[03-materiel#Matériel et risques|Matériel]] de soutien et/ou de qualité
- [[01-caracteristiques#Nom de code|Nom de code]]
## Désavantages 

Idem dans le sens inverse : 

- [[05-traits|Traits]] négatifs
- [[06-etats|Etats]] négatifs
- Matériel de mauvaise qualité ([[03-materiel#Camelote|Camelote]])

#WIP : modifier l'exemple pour en faire un risque non antagoniste (par exemple, forcer une porte)
>[!example]
> Velvet Reverb (Ingénieur, traits négatifs Franc, Crédule, Chétif) veut faire croire à un gardien d'un bâtiment officiel qu’il est l’employé de ménage de nuit. C’est un bluff, donc un risque de Secret. Il parie un jeton de Secret.	
>- Avantage : un badge de technicien de surface contrefait (matériel de soutien) : +1.
>- Désavantage : Franc s’applique au mensonge : -1.
>- Désavantage : le Narrateur note qu’il est 2h du matin et qu’aucun ménage n’est prévu à cette heure : -1.	
>
>T = 1 - 2 = -1, donc le seuil est de 9 + 1 = 10.
>
>Il tire une Dame (12) : réussite, le garde le laisse passer et Velvet Reverb récupère son jeton. Avec un 10, c’était « sur le fil » : il passe, mais perd son jeton. Avec un 6, c’est un échec : le garde réclame ses papiers et le jeton est perdu.

## Risque antagoniste 

Un Risque est dit "antagoniste" si l'agent s'oppose d'une manière ou d'une autre à un ou plusieurs PNJ (ou même agents).

La différence de score de VIS avec le PNJ compte comme autant d'avantages ou de désavantages pour l'agent. Si plusieurs PNJ se liguent contre l'agent, leurs scores sont additionnés. 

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

## Négociation

En cas de négociations pécuniaires (risque d'Influence), des modificateurs s'appliquent en fonction du [[02-argent|coût]] débattu.

| Proposition                                  | Modificateur   |
| -------------------------------------------- | -------------- |
| Même tranche de coût, mais inférieur au prix | 1 désavantage  |
| -1 coût                                      | 3 désavantages |
| Même tranche de coût, mais supérieur au prix | 1 avantage     |
| +1 coût                                      | 3 avantages    |
## Faille

En cas de risque antagoniste d'Influence, si un agent connait la faille d'un PNJ, il gagne 3 avantages. 

#WIP renvoyer vers enquête de contre-espionnage

#WIP : toujours pas convaincu
# Règles spéciales

## Risque réactionnel 

Risque imposé par le Narrateur à l'agent. Par exemple, pour se défendre d'une attaque surprise, ou remarquer un détail dans son environnement. Un agent n'a pas à parier de jeton pour entrer dans un risque réactionnel. Il ne peut donc pas en perdre, sauf un jeton de confiance en cas d'échec critique.

#WIP : faire un exemple pour plusieurs types de risque réactionnel : combat (violence), et perception (Influence)
```
	Spectre entre dans un entrepôt. Le Narrateur déclare un risque réactionnel de Secret : un garde se retourne. Spectre ne parie aucun jeton. Il tire un 3 contre un seuil de 9 : échec. Le garde l'a aperçu. Il ne perd cependant aucun jeton.
```

