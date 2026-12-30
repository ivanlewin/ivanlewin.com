import axios from 'axios';
import { fetchPackageType } from '../../types/couriers';
import {
  API_BASE, DESTINATIONS, MERCADOLIBRE_HTML_BASE, PRODUCT_CODES, TRACKS,
} from './constants';
import { SHIPMENT_TYPE } from './types';
import { parseMercadolibreHTMLTable } from './utils';

export const fetchPackage: fetchPackageType = async (trackingCode, shipmentType) => {
  try {
    if (shipmentType === 'MERCADOLIBRE') {
      const url = new URL(MERCADOLIBRE_HTML_BASE);
      url.searchParams.append('id', trackingCode);
      const { data: page } = await axios.get(url.toString());
      const data = parseMercadolibreHTMLTable(page);
      return data;
    }

    const track = TRACKS[shipmentType];
    const url = new URL(API_BASE + track);

    const productCode = trackingCode.substring(0, 2);
    const trackingNumber = trackingCode.substring(2);

    url.searchParams.append('destination', DESTINATIONS[shipmentType]);
    url.searchParams.append('product_code', productCode);
    url.searchParams.append('id_shipping', trackingNumber);
    const response = await axios.get(url.toString());
    return response;
  } catch (error) {
    console.error(error);
    return null;
  }
};

// export const formatTrackingCode = (trackingCode: string, shipmentType: SHIPMENT_TYPE): string => {
//   if (shipmentType === 'MERCADOLIBRE') {
//     return trackingCode.replace(/[^\w\d]/g, '');
//   }
//   return trackingCode;
// };

// export const getShipmentType = (trackingCode: string): SHIPMENT_TYPE => {
//   const potentialProductCode = trackingCode.substring(0, 2);
//   if (PRODUCT_CODES.NACIONAL_NACIONAL_PLUS.includes(potentialProductCode)) {
//     return 'NACIONAL_NACIONAL_PLUS';
//   } if (PRODUCT_CODES.NACIONAL_NACIONAL_REGULAR.includes(potentialProductCode)) {
//     return 'NACIONAL_NACIONAL_REGULAR';
//   } if (PRODUCT_CODES.NACIONAL_INTERNACIONAL.includes(potentialProductCode)) {
//     return 'NACIONAL_INTERNACIONAL';
//   }
//   if (trackingCode.length === 12) {
//     return 'INTERNACIONAL_NACIONAL';
//   }
//   if (trackingCode.length === 12) {
//     // DNI || PASAPORTE
//     // return 'DNI';
//   }
//   return 'MERCADOLIBRE';
// };

export const validateTrackingCode = (trackingCode: string, shipmentType: SHIPMENT_TYPE): boolean => {
  if (shipmentType === 'NACIONAL_NACIONAL_PLUS') {
    if (trackingCode.length > 11) { // two digit product code + up to 9 digits tracking code
      return false;
    }
    if (!PRODUCT_CODES.NACIONAL_NACIONAL_PLUS.includes(trackingCode.substring(0, 2))) { // bad product code
      return false;
    }
    return /^[\d]+$/.test(trackingCode.substring(2)); // check tracking code is only digits
  }

  if (shipmentType === 'NACIONAL_NACIONAL_REGULAR') {
    if (trackingCode.length > 11) { // two digit product code + up to 9 digits tracking code
      return false;
    }
    if (!PRODUCT_CODES.NACIONAL_NACIONAL_REGULAR.includes(trackingCode.substring(0, 2))) { // bad product code
      return false;
    }
    return /^[\d]+$/.test(trackingCode.substring(2)); // check tracking code is only digits
  }

  if (shipmentType === 'NACIONAL_INTERNACIONAL') {
    if (trackingCode.length > 11) { // two digit product code + up to 9 digits tracking code
      return false;
    }
    if (!PRODUCT_CODES.NACIONAL_INTERNACIONAL.includes(trackingCode.substring(0, 2))) { // bad product code
      return false;
    }
    return /^[\d]+$/.test(trackingCode.substring(2)); // check tracking code is only digits
  }

  if (shipmentType === 'INTERNACIONAL_NACIONAL') {
    return trackingCode.length <= 13; // up to 13 digits tracking code
  }

  if (shipmentType === 'DNI' || shipmentType === 'PASAPORTE') {
    return trackingCode.length <= 12 && /^[\d]+$/.test(trackingCode);
  }

  if (shipmentType === 'MERCADOLIBRE') {
    return trackingCode.replace(/[^\w\d]/g, '').length === 18;
  }

  if (shipmentType === 'ECOMMERCE') {
    return trackingCode.length <= 40;
  }

  return trackingCode.length <= 9 && /^[\d]+$/.test(trackingCode);
};
