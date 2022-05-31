import axios from 'axios';
import { fetchPackageType } from '../../types/couriers';
import { ShipmentResponse } from './types';
import { API_BASE } from './constants';

const buildURL = (trackingCode: string): string => {
  const url = new URL(API_BASE);
  url.searchParams.set('cuip', trackingCode);
  url.searchParams.set('token', null);
  url.searchParams.set('idEquipo', '4d0daa3e8e3f3744');
  url.searchParams.set('cv', '40775');

  return url.toString();
};

export const fetchPackage: fetchPackageType = async (trackingCode) => {
  try {
    const endpoint = buildURL(trackingCode);
    const response = await axios.get<ShipmentResponse>(endpoint);
    const { data } = response;
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const formatTrackingCode = (): string => '';

export const validateTrackingCode = (): boolean => true;
