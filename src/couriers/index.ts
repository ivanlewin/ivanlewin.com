/* eslint-disable no-unused-vars */
import { fetchPackage as fetchCorreoArgentino } from './correo-argentino';
import { fetchPackage as fetchAndreani } from './andreani';
import { fetchPackage as fetchOCA } from './oca';

export default {
  'correo-argentino': fetchCorreoArgentino,
  andreani: fetchAndreani,
  oca: fetchOCA,
};
