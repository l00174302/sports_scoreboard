import { useEffect, useState } from "react";

const API = "http://localhost:8000/results";

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

interface Match {
  match_id: number;
  homeCode: string;
  home: string;
  awayCode: string;
  away: string;
  hgoals: number;
  agoals: number;
  hXgoals: number;
  aXgoals: number;
  season: number;
}

interface Row {
  code: string;
  team: string;
  played: number;
  xW: number;
  xD: number;
  xL: number;
  xGF: number;
  xGA: number;
  xPts: number;
  pts: number;
}

type SortKey = "xPts" | "pts";

function XTables() {
  const [season, setSeason] = useState("2016");
  const [matches, setMatches] = useState<Match[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("xPts");
  const [sortAsc, setSortAsc] = useState(false); // false = highest first
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(API)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || `Request failed (${res.status})`);
        return data;
      })
      .then((data: Match[]) => setMatches(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, []);

  // build the table for the selected season
  const table = new Map<string, Row>();

  const getRow = (code: string, team: string) => {
    if (!table.has(code)) {
      table.set(code, {
        code,
        team,
        played: 0,
        xW: 0,
        xD: 0,
        xL: 0,
        xGF: 0,
        xGA: 0,
        xPts: 0,
        pts: 0,
      });
    }
    return table.get(code)!;
  };

  // apply one team's side of a match
  const apply = (
    row: Row,
    goalsFor: number,
    goalsAgainst: number,
    xFor: number,
    xAgainst: number,
  ) => {
    row.played += 1;
    row.xGF += xFor;
    row.xGA += xAgainst;

    if (goalsFor > goalsAgainst) row.pts += 3;
    else if (goalsFor === goalsAgainst) row.pts += 1;

    // expected result: within 0.5 xG is a draw
    const diff = xFor - xAgainst;
    if (Math.abs(diff) <= 0.5) {
      row.xD += 1;
      row.xPts += 1;
    } else if (diff > 0) {
      row.xW += 1;
      row.xPts += 3;
    } else {
      row.xL += 1;
    }
  };

  matches
    .filter((m) => m.season === Number(season))
    .forEach((m) => {
      const hx = Number(m.hXgoals);
      const ax = Number(m.aXgoals);
      apply(getRow(m.homeCode, m.home), m.hgoals, m.agoals, hx, ax);
      apply(getRow(m.awayCode, m.away), m.agoals, m.hgoals, ax, hx);
    });

  // sorting
  const dir = sortAsc ? 1 : -1;

  const rows = [...table.values()].sort(
    (a, b) =>
      dir * (a[sortKey] - b[sortKey]) ||
      b.xGF - b.xGA - (a.xGF - a.xGA) ||
      a.team.localeCompare(b.team),
  );

  const arrow = sortAsc ? "^" : "⌄";

  const clickSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc(!sortAsc);
    else setSortKey(key);
  };

  const pointer = { cursor: "pointer" };

  return (
    <div className="container-fluid px-4 py-4">
      <h1>{season} Season xTable</h1>

      <div>
        {["2016", "2017"].map((s) => (
          <span key={s} className="me-3">
            <input
              type="radio"
              id={`x${s}`}
              name="season"
              checked={season === s}
              onChange={() => setSeason(s)}
            />{" "}
            <label htmlFor={`x${s}`}>{s}</label>
          </span>
        ))}
      </div>
      <hr />

      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>Pld</th>
            <th>xW</th>
            <th>xD</th>
            <th>xL</th>
            <th>xGF</th>
            <th>xGA</th>
            <th>xGDiff</th>
            <th style={pointer} onClick={() => clickSort("xPts")}>
              xPts {arrow}
            </th>
            <th>|</th>
            <th style={pointer} onClick={() => clickSort("pts")}>
              Pts {arrow}
            </th>
            <th>Pts-xPts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const delta = r.pts - r.xPts;
            return (
              <tr key={r.code}>
                <td>{i + 1}</td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img src={getLogo(r.code)} alt={r.code} height="30" />
                    <span>{r.team}</span>
                  </div>
                </td>
                <td>{r.played}</td>
                <td>{r.xW}</td>
                <td>{r.xD}</td>
                <td>{r.xL}</td>
                <td>{r.xGF.toFixed(2)}</td>
                <td>{r.xGA.toFixed(2)}</td>
                <td>{(r.xGF - r.xGA).toFixed(2)}</td>
                <td className="fw-bold">{r.xPts}</td>
                <td>|</td>
                <td className="fw-bold">
                  {r.pts}
                  {r.pts < r.xPts ? "⌄" : r.pts > r.xPts ? "^" : ""}
                </td>
                <td
                  style={{
                    color: delta > 0 ? "green" : delta < 0 ? "red" : undefined,
                  }}
                >
                  {delta > 0 ? `+${delta}` : delta}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default XTables;
