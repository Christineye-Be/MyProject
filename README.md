# Salesforce DX Project: Next Steps

Now that you’ve created a Salesforce DX project, what’s next? Here are some documentation resources to get you started.

## How Do You Plan to Deploy Your Changes?

Do you want to deploy a set of changes, or create a self-contained application? Choose a [development model](https://developer.salesforce.com/tools/vscode/en/user-guide/development-models).

## Configure Your Salesforce DX Project

The `sfdx-project.json` file contains useful configuration information for your project. See [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm) in the _Salesforce DX Developer Guide_ for details about this file.

## Read All About It

- [Salesforce Extensions Documentation](https://developer.salesforce.com/tools/vscode/)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)

## UX mockups - Enquete logement

Ces maquettes LWC proposent deux experiences :

- **Tableau de bord** : vue globale des logements, acces rapide aux fiches
  actives et aux demandes/propositions en cours.
- **Formulaire guide** : parcours centre sur la saisie, avec une selection de
  logement puis un formulaire par dimension.

### Composants disponibles

- `c: housingSurveyApp` : conteneur avec les deux experiences.
- `c: housingSurveyDashboard` : experience tableau de bord.
- `c: housingSurveyForm` : experience formulaire guide.

### Utilisation

1. Deployer les composants LWC.
2. Ajouter `housingSurveyApp` (ou un des deux autres) a une Lightning App Page.
3. Les donnees sont **mockees** avec 4 logements d'exemple.

### Conseils UX

- **Tableau de bord** recommande si le gestionnaire doit comparer rapidement
  les logements et identifier les demandes en attente.
- **Formulaire guide** recommande si la priorite est la saisie pas a pas et la
  reduction des erreurs.
