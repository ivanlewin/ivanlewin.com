import { Package } from './packages';

export type User = {
    id: string;
    email: string;
    name: {
        given: string;
        family: string;
        display: string;
    };
    watchedPackages: Package[];
};
