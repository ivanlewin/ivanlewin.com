import { fetchPackage as fetchCorreoArgentino } from './correo-argentino';
import { SHIPMENT_TYPES as correoArgentinoShipmentTypes } from './correo-argentino/constants';

import { fetchPackage as fetchAndreani } from './andreani';

import { fetchPackage as fetchOCA } from './oca';
import { SHIPMENT_TYPES as ocaShipmentTypes } from './oca/constants';

export const fetch = {
  'correo-argentino': fetchCorreoArgentino,
  andreani: fetchAndreani,
  oca: fetchOCA,
};

export const SHIPMENT_TYPES = {
  'correo-argentino': correoArgentinoShipmentTypes,
  oca: ocaShipmentTypes,
};
