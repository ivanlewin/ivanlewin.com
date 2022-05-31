import axios from 'axios';
import { fetchPackageType } from '../../types/couriers';
import { ShipmentResponse } from './types';
import { API_BASE } from './constants';

const buildURL = (trackingCode: string, trazas?: boolean): string => {
  let url = API_BASE + trackingCode;
  if (trazas) {
    url += '/trazas';
  }
  return url;
};

export const fetchPackage: fetchPackageType = async (trackingCode) => {
  try {
    // const endpoint = buildURL(trackingCode);
    // const response = await axios.get<ShipmentResponse>(endpoint);
    // const { data } = response;
    // console.log(data);

    const tracesEndpoint = buildURL(trackingCode, true);
    const tracesResponse = await axios.get<ShipmentResponse>(tracesEndpoint);
    const { data: traces } = tracesResponse;
    // console.log(traces);
    return traces;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const formatTrackingCode = (): string => '';

export const validateTrackingCode = (): boolean => true;
