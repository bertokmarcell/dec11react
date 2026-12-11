import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type INGATLANTYPE } from "../INGATLANTYPE";
import { GetIngatlanok } from "../service/service";

export interface INGATLANCONTEXTTYPE {
    ingatlanlist: INGATLANTYPE[];
    selectedKatId: string;
    setSelectedKatId: (id: string) => void;
    selectedIngatlan: INGATLANTYPE | null;               
    setSelectedIngatlan: (ingatlan: INGATLANTYPE | null) => void; 
    load: boolean;
    hiba: string | null;
}

const IngatlanContext = createContext<INGATLANCONTEXTTYPE | undefined>(undefined);

export function IngatlanProvider({ children }: { children: ReactNode }) {
    const [ingatlanlist, setIngatlanlist] = useState<INGATLANTYPE[]>([]);
    const [selectedKatId, setSelectedKatId] = useState<string>("");
    const [selectedIngatlan, setSelectedIngatlan] = useState<INGATLANTYPE | null>(null);
    const [load, setLoad] = useState<boolean>(true);
    const [hiba, setHiba] = useState<string | null>(null);

    useEffect(() => {
        setLoad(true);
        GetIngatlanok(selectedKatId || null)
            .then((data) => {
                setIngatlanlist(data);
                setHiba(null);
            })
            .catch(() => {
                setHiba("noreach");
            })
            .finally(() => {
                setLoad(false);
            });
    }, [selectedKatId]);

    return (
        <IngatlanContext.Provider
            value={{
                ingatlanlist,
                selectedKatId,
                setSelectedKatId,
                selectedIngatlan,
                setSelectedIngatlan,
                load,
                hiba,
            }}
        >
            {children}
        </IngatlanContext.Provider>
    );
}

export function useIngatlanok() {
    const ctx = useContext(IngatlanContext);
    if (!ctx) {
        throw new Error("problem here");
    } else {
        return ctx;
    }
}