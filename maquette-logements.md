# Maquette UX - Enquete annuelle logements (Salesforce LWC)

## Recommandation rapide
Experience principale conseillee: **tableau de bord master/detail**
(liste a gauche, detail a droite). Raison: l'utilisateur consulte plusieurs
logements et doit comparer l'etat "actif" et les "propositions" sur 3
dimensions. Le master/detail reduit les clics et garde la vue d'ensemble.

Experience alternative: **formulaire en 3 etapes** (wizard) pour creer une
demande sur une dimension, utile pour un flux focalise "creer".

Les deux experiences peuvent coexister: liste + detail pour la consultation,
bouton "Faire une demande" qui ouvre le wizard.

## Donnees d'exemple (4 logements)
| Code  | Adresse                | Type      | Statut |
|------|------------------------|-----------|--------|
| L-001 | 12 rue des Lilas, Paris | T3        | Actif  |
| L-002 | 8 av. Victor Hugo, Lyon | T2        | Actif  |
| L-003 | 4 rue Nationale, Lille  | Studio    | Actif  |
| L-004 | 25 bd du Port, Nantes   | T4        | Actif  |

## Ecran 1 - Tableau de bord (liste + detail)

+----------------------------------------------------------------------------------+
| Enquete annuelle logements                                                        |
| [Recherche...] [Filtre: Tous] [Annee: 2026]                      [Aide]          |
|----------------------------------------------------------------------------------|
| LISTE LOGEMENTS                      | DETAIL LOGEMENT (selection)                |
|--------------------------------------|--------------------------------------------|
| Code  Adresse                Statut  | Logement L-001 - 12 rue des Lilas, Paris   |
| L-001 12 rue des Lilas       Actif   | Derniere maj: 2025-11-18                    |
| L-002 8 av. Victor Hugo      Actif   |                                            |
| L-003 4 rue Nationale        Actif   | [Caracteristiques] [Attribution] [Occupation]|
| L-004 25 bd du Port          Actif   |                                            |
|                                      | CARACTERISTIQUES (Actif)                   |
| [Voir details] [Historique]          | - Superficie: 72 m2                         |
|                                      | - Nb pieces: 3                              |
|                                      | - Desaffectation: Non                       |
|                                      |                                            |
|                                      | PROPOSITION EN COURS (Soumis 2026-01-10)    |
|                                      | - Superficie: 75 m2                         |
|                                      | - Nb pieces: 3                              |
|                                      | - Desaffectation: Non                       |
|                                      | [Voir la demande]                           |
|                                      |                                            |
|                                      | CTA: [Demander mise a jour]                 |
|----------------------------------------------------------------------------------|
| (Même structure pour Attribution et Occupation)                                  |
+----------------------------------------------------------------------------------+

### Cartes detaillees par dimension (exemple sur la meme page)
Chaque carte affiche l'etat **Actif** et l'eventuelle **Proposition**.

CARTE 1 - Caracteristiques
- Actif:
  - Superficie
  - Nb de pieces
  - Desaffectation (Oui/Non)
- Proposition (si existe):
  - Valeurs proposees + statut
  - Date d'envoi + auteur
- Actions: "Demander mise a jour", "Voir la demande"

CARTE 2 - Attribution
- Actif:
  - Type de concession
  - Fonction de l'attributaire
  - Date de debut
  - Employeur
  - Astreintes
  - Reference deliberation CA
  - Date deliberation CA
- Proposition (si existe)
- Actions: "Proposer attribution", "Voir la demande"

CARTE 3 - Occupation
- Actif:
  - Date de debut
  - Date de fin
  - Fonction de l'occupant
  - Nom et prenom de l'occupant
  - Date de naissance de l'occupant
- Proposition (si existe)
- Actions: "Proposer occupation", "Voir la demande"

## Ecran 2 - Creation d'une demande (wizard 3 etapes)
Le wizard est utilise uniquement si l'utilisateur clique "Demander/Proposer".

Etape 1 - Choisir la dimension
[] Caracteristiques  [] Attribution  [] Occupation

Etape 2 - Saisir les nouvelles valeurs (formulaire dynamique)
Exemple Caracteristiques:
  Superficie [____]  Nb pieces [__]  Desaffectation [Oui/Non]

Etape 3 - Recapitulatif + soumission
  - Valeurs actuelles vs proposees (comparatif)
  - Commentaire libre
  - Piece jointe (optionnel)
  [Soumettre la demande]

## Etats et feedback
- Badges: ACTIF, PROPOSITION, EN ATTENTE, APPROUVE, REFUSE
- Toast de confirmation apres soumission
- Carte "Proposition" visible sur le meme ecran pour rappel
- Historique accessible par "Voir la demande" (drawer ou modal)

## Conseils UX
- Afficher actif vs propose en colonnes (comparaison rapide).
- Mettre en avant les champs qui changent (surbrillance).
- Desactiver "Proposer" si une proposition est deja en attente,
  avec lien vers la demande existante.
- Une seule selection active dans la liste pour eviter la confusion.

## Proposition de structure LWC (SLDS)
- annualHousingSurveyApp (container, grid)
  - housingList (lightning-datatable)
  - housingDetail (tabs + cards)
    - characteristicsCard
    - attributionCard
    - occupationCard
  - requestModal (lightning-record-edit-form)
  - requestSummary (resume et statut)

## Notes techniques (Salesforce)
- Utiliser SLDS: lightning-card, lightning-layout, lightning-tabset.
- Prefill des valeurs actives dans le formulaire pour faciliter la saisie.
- Stocker la proposition comme un enregistrement "Demande" lie au Logement
  et a la Dimension (Caracteristiques / Attribution / Occupation).
