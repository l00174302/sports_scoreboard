import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API = "http://localhost:8000/matchShotData";

interface Shot {
  match_id: number;
  date: string;
  home: string;
  away: string;
  hgoals: number;
  agoals: number;
  side: "h" | "a";
  shotnumber: number;
  xg: number;
  league: string;
  season: number;
}
const HOME_COLOR = "#0d6efd"; // blue
const AWAY_COLOR = "#dc3545"; // red
function MatchShotData() {
  const { id } = useParams();
  const [shots, setShots] = useState<Shot[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API}/${id}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || `Request failed (${res.status})`);
        return data;
      })
      .then((data: Shot[]) => setShots(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [id]);
  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (shots.length === 0) return <p className="m-4">Loading...</p>;

  const first = shots[0]; // match details are repeated on every row

  const sorted = [...shots].sort((a, b) => a.shotnumber - b.shotnumber);

  let homeTotal = 0;
  let awayTotal = 0;
  const rows = sorted.map((s) => {
    const xg = Number(s.xg);
    if (s.side === "h") homeTotal += xg;
    else awayTotal += xg;
    return { ...s, xg, homeTotal, awayTotal };
  });

  return (
    <div className="container-fluid px-4 py-4">
      <h1>
        <span style={{ color: HOME_COLOR }}>{first.home}</span> {first.hgoals}-
        {first.agoals} <span style={{ color: AWAY_COLOR }}>{first.away}</span>
      </h1>

      <table className="table">
        <thead>
          <tr>
            <th>#.Team</th>
            <th>xG</th>
            <th>xG</th>
            <th>xG</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.shotnumber}>
              <td>
                {r.shotnumber}. {r.side === "h" ? r.home : r.away}
              </td>
              <td>{r.side === "h" ? r.xg.toFixed(2) : ""}</td>
              <td>{r.side === "a" ? r.xg.toFixed(2) : ""}</td>
              <td>
                {" "}
                <div className="d-flex align-items-center gap-2">
                  <div
                    style={{
                      width: `${Math.max(r.xg * 200, 2)}px`,
                      height: "16px",
                      backgroundColor: r.side === "h" ? HOME_COLOR : AWAY_COLOR,
                    }}
                  />
                  <span>{r.xg.toFixed(2)}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="fw-bold">
            <td>Total</td>
            <td>{homeTotal.toFixed(2)}</td>
            <td>{awayTotal.toFixed(2)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default MatchShotData;
