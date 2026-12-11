import { type INGATLANTYPE } from "../INGATLANTYPE";
import { useIngatlanok } from "../context/IngatlanContext";

export default function Ingatlan({ ingatlan }: { ingatlan: INGATLANTYPE }) {
    const { setSelectedIngatlan } = useIngatlanok();

    return (
        <div className="egydarab">
            <h3>{ingatlan.leiras}</h3>
            <p>Kategória: {ingatlan.kat?.katnev}</p>
            <p>Ár: {ingatlan.ar} Ft</p>
            <p>{ingatlan.datum}</p>
            <p>Tehermentes: {ingatlan.teher ? "Nem (terhelt)" : "Igen"}</p>

            {ingatlan.kep && (
                <img
                    src={`/kepek/${ingatlan.kep}`}
                    alt={ingatlan.leiras}
                />
            )}

            <button onClick={() => setSelectedIngatlan(ingatlan)}>
                megtekintes
            </button>
        </div>
    );
}