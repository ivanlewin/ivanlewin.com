/* eslint-disable import/no-unresolved */
import { Place } from './places';

export type Package = {
    trackingNumber: string;
    sender?: string;
};

export type Trace = {
    status: string;
    event: string;
    datetime: string;
    legend: string;
    secondaryLegend?: string;
    rectified: boolean;
    location: Place;
};
