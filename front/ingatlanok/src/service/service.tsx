import { type INGATLANTYPE } from "../INGATLANTYPE";
const url = 'http://127.0.0.1:8000/graphql';
export type KATTYPE = {
    id: string;
    katnev: string;
};
export function GetIngatlanok(katId?: string | number | null): Promise<INGATLANTYPE[]> {
    const query = `
        query ($kat_id: ID) {
            ingatlans(kat_id: $kat_id) {
                id
                kat_id
                leiras
                datum
                teher
                ar
                kep
                kat {
                    id
                    katnev
                }
            }
        }
    `;
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
    query,
    variables: katId ? { kat_id: katId } : {} 
})
    })
    .then((res) => res.json())
    .then((result) => {
        console.log("Frontend válasz:", result);
        return result.data.ingatlans as INGATLANTYPE[];
    });
}
export function GetKategoriak(): Promise<KATTYPE[]> {
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            query: `query { kats { id katnev } }`
        })
    })
    .then((res) => res.json())
    .then((result) => result.data.kats as KATTYPE[]);
}