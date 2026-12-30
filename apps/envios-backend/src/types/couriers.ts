/* eslint-disable no-unused-vars */
import { COURIERS } from '../couriers/constants';
import { SHIPMENT_TYPE } from '../couriers/correo-argentino/types';

export type COURIER = keyof typeof COURIERS;

export type fetchPackageType = (trackingCode: string, shipmentType?: SHIPMENT_TYPE) => Promise<any>;
