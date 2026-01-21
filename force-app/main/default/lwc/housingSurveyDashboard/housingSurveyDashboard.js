import { LightningElement } from 'lwc';

const HOUSINGS = [
  {
    id: 'L-001',
    name: 'Logement A - Centre',
    address: '12 Rue du Parc',
    zone: 'Centre',
    status: 'Actif',
    caracteristiques: {
      superficie: 72,
      pieces: 3,
      desaffectation: 'Non'
    },
    attribution: {
      typeConcession: 'Nominative',
      fonctionAttributaire: 'Responsable equipe',
      dateDebut: '2023-09-01',
      employeur: 'Ville de Lyon',
      astreintes: 'Oui',
      refCA: 'CA-2023-09-14',
      dateCA: '2023-09-14'
    },
    occupation: {
      dateDebut: '2023-10-01',
      dateFin: '',
      fonctionOccupant: 'Responsable equipe',
      nomPrenom: 'Camille Martin',
      dateNaissance: '1988-04-19'
    },
    pendingCaracteristiques: {
      superficie: 74,
      pieces: 3,
      desaffectation: 'Non',
      statut: 'En attente'
    },
    pendingAttribution: null,
    pendingOccupation: {
      dateDebut: '2026-02-01',
      dateFin: '',
      fonctionOccupant: 'Responsable equipe',
      nomPrenom: 'Camille Martin',
      dateNaissance: '1988-04-19',
      statut: 'Propose'
    }
  },
  {
    id: 'L-002',
    name: 'Logement B - Gare',
    address: '8 Avenue de la Gare',
    zone: 'Gare',
    status: 'Actif',
    caracteristiques: {
      superficie: 58,
      pieces: 2,
      desaffectation: 'Non'
    },
    attribution: {
      typeConcession: 'Par service',
      fonctionAttributaire: 'Agent technique',
      dateDebut: '2021-05-15',
      employeur: 'Communaute urbaine',
      astreintes: 'Oui',
      refCA: 'CA-2021-04-28',
      dateCA: '2021-04-28'
    },
    occupation: {
      dateDebut: '2021-06-01',
      dateFin: '',
      fonctionOccupant: 'Agent technique',
      nomPrenom: 'Alex Dupont',
      dateNaissance: '1990-02-11'
    },
    pendingCaracteristiques: null,
    pendingAttribution: {
      typeConcession: 'Nominative',
      fonctionAttributaire: 'Agent technique',
      dateDebut: '2026-03-01',
      employeur: 'Communaute urbaine',
      astreintes: 'Oui',
      refCA: 'CA-2026-01-15',
      dateCA: '2026-01-15',
      statut: 'Brouillon'
    },
    pendingOccupation: null
  },
  {
    id: 'L-003',
    name: 'Logement C - Nord',
    address: '35 Rue des Lilas',
    zone: 'Nord',
    status: 'Actif',
    caracteristiques: {
      superficie: 90,
      pieces: 4,
      desaffectation: 'Non'
    },
    attribution: {
      typeConcession: 'Nominative',
      fonctionAttributaire: 'Directeur adjoint',
      dateDebut: '2020-01-10',
      employeur: 'Ville de Lyon',
      astreintes: 'Non',
      refCA: 'CA-2019-12-10',
      dateCA: '2019-12-10'
    },
    occupation: {
      dateDebut: '2020-02-01',
      dateFin: '',
      fonctionOccupant: 'Directeur adjoint',
      nomPrenom: 'Sarah Noel',
      dateNaissance: '1985-11-02'
    },
    pendingCaracteristiques: null,
    pendingAttribution: null,
    pendingOccupation: null
  },
  {
    id: 'L-004',
    name: 'Logement D - Sud',
    address: '3 Chemin des Amandiers',
    zone: 'Sud',
    status: 'Actif',
    caracteristiques: {
      superficie: 64,
      pieces: 3,
      desaffectation: 'Oui'
    },
    attribution: {
      typeConcession: 'Par service',
      fonctionAttributaire: 'Chef de service',
      dateDebut: '2022-04-01',
      employeur: 'Metropole',
      astreintes: 'Oui',
      refCA: 'CA-2022-03-18',
      dateCA: '2022-03-18'
    },
    occupation: {
      dateDebut: '2022-05-01',
      dateFin: '2025-12-31',
      fonctionOccupant: 'Chef de service',
      nomPrenom: 'Nina Lopez',
      dateNaissance: '1979-07-09'
    },
    pendingCaracteristiques: {
      superficie: 64,
      pieces: 3,
      desaffectation: 'Oui',
      statut: 'Valide'
    },
    pendingAttribution: null,
    pendingOccupation: {
      dateDebut: '2026-01-15',
      dateFin: '',
      fonctionOccupant: 'Chef de service',
      nomPrenom: 'Nina Lopez',
      dateNaissance: '1979-07-09',
      statut: 'En attente'
    }
  }
];

const DESAFFECTATION_OPTIONS = [
  { label: 'Oui', value: 'Oui' },
  { label: 'Non', value: 'Non' }
];

const TYPE_CONCESSION_OPTIONS = [
  { label: 'Nominative', value: 'Nominative' },
  { label: 'Par service', value: 'Par service' }
];

const ASTREINTES_OPTIONS = [
  { label: 'Oui', value: 'Oui' },
  { label: 'Non', value: 'Non' }
];

export default class HousingSurveyDashboard extends LightningElement {
  selectedHousingId = HOUSINGS[0].id;

  get housingRows() {
    return HOUSINGS.map((housing) => {
      const pendingCount = [
        housing.pendingCaracteristiques,
        housing.pendingAttribution,
        housing.pendingOccupation
      ].filter(Boolean).length;

      return {
        ...housing,
        pendingCount,
        rowClass: `housing-list-item slds-button slds-button_neutral slds-button_stretch ${
          housing.id === this.selectedHousingId ? 'housing-list-item-active' : ''
        }`
      };
    });
  }

  get selectedHousing() {
    return (
      HOUSINGS.find((housing) => housing.id === this.selectedHousingId) ||
      HOUSINGS[0]
    );
  }

  get totals() {
    return HOUSINGS.reduce(
      (acc, housing) => {
        acc.logements += 1;
        if (housing.pendingCaracteristiques) {
          acc.caracteristiques += 1;
        }
        if (housing.pendingAttribution) {
          acc.attribution += 1;
        }
        if (housing.pendingOccupation) {
          acc.occupation += 1;
        }
        return acc;
      },
      {
        logements: 0,
        caracteristiques: 0,
        attribution: 0,
        occupation: 0
      }
    );
  }

  get desaffectationOptions() {
    return DESAFFECTATION_OPTIONS;
  }

  get typeConcessionOptions() {
    return TYPE_CONCESSION_OPTIONS;
  }

  get astreintesOptions() {
    return ASTREINTES_OPTIONS;
  }

  handleSelect(event) {
    this.selectedHousingId = event.currentTarget.dataset.id;
  }
}
