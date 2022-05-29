/* eslint-disable import/no-unresolved */
import { Place } from './places';

export type Package = {
    trackingCode: string;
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
