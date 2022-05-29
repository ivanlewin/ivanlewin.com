type PlaceType = 'RESIDENCE' | 'DISTRIBUTION_CENTER' | 'POST_OFFICE' | 'OTHER';

export type Place = {
    type: PlaceType;
    location: string;
};
