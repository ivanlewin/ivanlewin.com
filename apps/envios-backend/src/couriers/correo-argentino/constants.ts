import { SHIPMENT_TYPE } from './types';

export const API_BASE = 'https://api.correoargentino.com.ar/backendappcorreo/api/api/shipping-tracking-';
export const MERCADOLIBRE_HTML_BASE = 'https://www.correoargentino.com.ar/empresas/tyt/service.php?cliente=16276000';

export const SHIPMENT_TYPES = [
  'NACIONAL_NACIONAL_PLUS',
  'NACIONAL_NACIONAL_REGULAR',
  'NACIONAL_INTERNACIONAL',
  'INTERNACIONAL_NACIONAL',
  'DNI',
  'PASAPORTE',
  'ECOMMERCE',
  'MERCADOLIBRE',
] as const;

export const TRACKS = {
  NACIONAL_NACIONAL_PLUS: 'nac',
  NACIONAL_NACIONAL_REGULAR: 'nac',
  NACIONAL_INTERNACIONAL: 'nac',
  INTERNACIONAL_NACIONAL: 'int-nac',
  DNI: 'document',
  PASAPORTE: 'document',
  ECOMMERCE: 'ec',
  MERCADOLIBRE: 'ml',
} as {
    // eslint-disable-next-line no-unused-vars
    [key in SHIPMENT_TYPE]: string;
  };

export const PRODUCT_CODES = {
  NACIONAL_NACIONAL_PLUS: [
    'CU',
    'SU',
    'EU',
    'PU',
  ],
  NACIONAL_NACIONAL_REGULAR: [
    'CD',
    'CL',
    'CM',
    'CO',
    'CP',
    'DE',
    'DI',
    'EC',
    'EE',
    'EO',
    'EP',
    'GC',
    'GD',
    'GE',
    'GF',
    'GO',
    'GR',
    'GS',
    'IN',
    'IS',
    'JP',
    'ND',
    'OL',
    'PP',
    'RD',
    'RE',
    'RR',
    'SD',
    'SL',
    'SP',
    'SR',
    'ST',
    'TC',
    'TL',
    'UP',
  ],
  NACIONAL_INTERNACIONAL: [
    'EE',
    'CX',
    'RR',
    'XP',
    'XX',
    'XR',
  ],
} as {
    // eslint-disable-next-line no-unused-vars
    [key in SHIPMENT_TYPE]: string[];
  };

export const DESTINATIONS = {
  NACIONAL_NACIONAL_PLUS: 'NacP',
  NACIONAL_NACIONAL_REGULAR: 'Nac',
} as {
    // eslint-disable-next-line no-unused-vars
    [key in SHIPMENT_TYPE]: string;
  };
