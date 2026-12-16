import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/table";
const TEAMS_API = "http://localhost:8000/teams";

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

interface TableRow {
  team: string;
  played: number;
  wins: number;
  draws: number;
  loses: number;
  goalsFor: number;
  goalsAg: number;
  points: number;
}

interface Team {
  code: string;
  name: string;
}

function Tables() {
  const [season, setSeason] = useState("2016");
  const [rows, setRows] = useState<TableRow[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState<string | null>(null);

  // table for the selected season
  useEffect(() => {
    setError(null);
    fetch(`${API}/${season}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || `Request failed (${res.status})`);
        return data;
      })
      .then((data: TableRow[]) => setRows(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [season]);

  // teams, fetched once, used to look up the logo code
  useEffect(() => {
    fetch(TEAMS_API)
      .then((res) => res.json())
      .then((data: Team[]) => setTeams(data))
      .catch(() => {});
  }, []);

  const codeFor = (name: string) =>
    teams.find((t) => t.name === name)?.code ?? "";

  return (
    <div className="container-fluid px-4 py-4">
      <h1>{season} Season Table</h1>

      <div>
        {["2016", "2017"].map((s) => (
          <span key={s} className="me-3">
            <input
              type="radio"
              id={s}
              name="season"
              checked={season === s}
              onChange={() => setSeason(s)}
            />{" "}
            <label htmlFor={s}>{s}</label>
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
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.team}>
              <td>{i + 1}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={getLogo(codeFor(r.team))}
                    alt={r.team}
                    height="30"
                  />
                  <Link to={`/teamResults/${(r.team)}/${season}`}>{r.team}</Link>
                </div>
              </td>
              <td>{r.played}</td>
              <td>{r.wins}</td>
              <td>{r.draws}</td>
              <td>{r.loses}</td>
              <td>{r.goalsFor}</td>
              <td>{r.goalsAg}</td>
              <td>{r.goalsFor - r.goalsAg}</td>
              <td className="fw-bold">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tables;
