import axios from 'axios';
import dayjs from 'dayjs';
import { fetchPackageType } from '../../types/couriers';
import { LogEstado, ShipmentResponse } from './types';
import { API_BASE } from './constants';
import { Response } from '../../types/packages';

export const formatTrackingCode = (): string => '';

export const validateTrackingCode = (): boolean => true;

const getDatetime = (date: LogEstado['FechaCompleta']): string => {
  const match = date.match(/\/Date\((\d+)\)\//);
  const epoch = match[1];
  if (epoch) {
    return dayjs(parseInt(epoch, 10)).local().format();
  }
  throw new Error('Couldnt parse FechaCompletaa');
};

// method to generate the verification code for a given tracking code
const getCV = ((trackingCode: string) => {
  // ASCII values of digits 0-9
  const ascii = {
    0: 48,
    1: 49,
    2: 50,
    3: 51,
    4: 52,
    5: 53,
    6: 54,
    7: 55,
    8: 56,
    9: 57,
  };

  const magicNumber = Array.from(trackingCode).reduce((prev, curr) => {
    const asciiValue = ascii[curr];
    return prev + (asciiValue * ((prev % 10) + 1));
  }, 0);

  const onlyDigits = trackingCode.replace(/[^\d]+/g, '');
  const firstFive = onlyDigits.substring(0, 5);
  const lastFour = onlyDigits.substring(onlyDigits.length - 5, onlyDigits.length);

  return (
    (parseInt(lastFour, 10) / (magicNumber % 10)) + (parseInt(firstFive, 10))
  );
});

const buildURL = (trackingCode: string): string => {
  const url = new URL(API_BASE);
  url.searchParams.set('cuip', trackingCode);
  url.searchParams.set('token', null);
  url.searchParams.set('idEquipo', '4d0daa3e8e3f3744');
  url.searchParams.set('cv', Math.floor(getCV(trackingCode)).toString());

  return url.toString();
};

const formatResponse = (response: ShipmentResponse): Response => ({
  package: {
    status: response.EnSeguimiento ? 'en-route' : 'delivered',
    trackingCode: response.Envio.NumeroEnvio,
    recipient: {
      name: response.Envio.DestinatarioNombre,
      address: response.Envio.DestinatarioDomicilio,
    },
    sender: {
      name: response.Envio.RemitenteNombre,
      address: response.Envio.RemitenteDomicilio,
    },
  },
  history: response.LogEstados.map((log) => ({
    status: log.Estado,
    datetime: getDatetime(log.FechaCompleta),
    event: log.Estado,
  })),
});

export const fetchPackage: fetchPackageType = async (trackingCode) => {
  try {
    const endpoint = buildURL(trackingCode);
    const response = await axios.get<ShipmentResponse>(endpoint);
    const { data } = response;
    return formatResponse(data);
  } catch (error) {
    console.error(error);
    return null;
  }
};
