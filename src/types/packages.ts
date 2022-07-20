/* eslint-disable import/no-unresolved */
import { Place } from './places';

type status = 'en-route' | 'delivered' | 'not-delivered' | 'unknown';

type sender = {
    name: string;
    address?: string;
};

type recipient = sender;

export type Package = {
    status: status;
    trackingCode: string;
    sender?: sender;
    recipient?: recipient;
};

type History = {
    status: string;
    event?: string;
    datetime: string;
    legend?: string;
    secondaryLegend?: string;
    rectified?: boolean;
    location?: Place;
};

export type Response = {
    package: Package;
    history: History[];
};
