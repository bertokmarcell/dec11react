export interface INGATLANTYPE{
    'id':number,
    'kat_id':number,
    'ar':number,
    'leiras':string,
    'datum':String,
    'teher':boolean,
    'kep':string,
    kat: {
        id: string;
        katnev: string;
    };
}
export interface KATTYPE{
    'id':number,
    'katnev':String,
}