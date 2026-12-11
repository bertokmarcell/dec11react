import { useIngatlanok } from "../context/IngatlanContext";
import Ingatlan from "./Ingatlan";

export default function Ingatlanok() {
    const {
        ingatlanlist,
        selectedKatId,
        setSelectedKatId,
        selectedIngatlan,
        setSelectedIngatlan,
        load,
        hiba,
    } = useIngatlanok();
    if (selectedIngatlan) {
        return (
            <div className="nagy-ingatlan">
                <button onClick={() => setSelectedIngatlan(null)}>
                    ← back
                </button>

                <h1>{selectedIngatlan.leiras}</h1>
                <h2>Kategória: {selectedIngatlan.kat?.katnev}</h2>
                <p>Ár: {selectedIngatlan.ar} Ft</p>
                <p>Hirdetés dátuma: {selectedIngatlan.datum}</p>
                <p>Tehermentes: {selectedIngatlan.teher ? "Nem (terhelt)" : "Igen"}</p>
                {selectedIngatlan.kep && (
                    <img
                        src={`/kepek/${selectedIngatlan.kep}`}
                        alt={selectedIngatlan.leiras}
                    />
                )}
            </div>
        );
    }
    return (
        <div>
            <div>
                <label htmlFor="kat-szuro">Kategória : </label>
                <select
                    id="kat-szuro"
                    value={selectedKatId}
                    onChange={(e) => setSelectedKatId(e.target.value)}
                >
                    <option value="">all</option>
                    <option value="1">apartman</option>
                    <option value="2">lakás</option>
                    <option value="3">emeletes</option>
                    <option value="4">városi lakás</option>
                </select>
            </div>

            {hiba && <p style={{ textAlign: "center" }}>Hiba: {hiba}</p>}

            {load ? (
                <p style={{ textAlign: "center" }}>Betöltés...</p>
            ) : (
                <div className="alre">
                    {ingatlanlist.map((e) => (
                        <Ingatlan key={e.id} ingatlan={e} />
                    ))}
                </div>
            )}
        </div>
    );
}