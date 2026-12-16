import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = "http://localhost:8000/resultsByTeam";

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

interface Result {
  match_id: number;
  date: string;
  homeCode: string;
  home: string;
  awayCode: string;
  away: string;
  hgoals: number;
  agoals: number;
  hXgoals: number;
  aXgoals: number;
  league: string;
  season: number;
}

type Outcome = "win" | "loss" | "draw" | "none";

const ICONS: Record<Outcome, string> = {
  win: "🟢",
  loss: "🔴",
  draw: "⚫",
  none: "🔵",
};

const outcomeFor = (m: Result, team: string): Outcome => {
  if (m.hgoals === 0 && m.agoals === 0) return "none"; // didn't happen
  const isHome = m.home === team;
  const mine = isHome ? m.hgoals : m.agoals;
  const theirs = isHome ? m.agoals : m.hgoals;
  if (mine > theirs) return "win";
  if (mine < theirs) return "loss";
  return "draw";
};

function TeamResults() {
  const { team = "Chelsea", season = "2016" } = useParams();
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    fetch(`${API}/${team}/${season}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || `Request failed (${res.status})`);
        return data;
      })
      .then((data: Result[]) =>
        setResults(
          [...data].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
          ),
        ),
      )
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [team, season]);

const outcomes = results.map((m) => outcomeFor(m, team));

// the five matches before row i, most recent first
const previous5 = (i: number) =>
  outcomes.slice(Math.max(0, i - 5), i).reverse();
  return (
    <div className="container-fluid px-4 py-4">
      <h1>
        {season} {team} Results
      </h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Home</th>
            <th></th>
            <th>Away</th>
            <th>Season</th>
            <th>Last 6 Results</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr key={r.match_id}>
              <td>{r.date.slice(0, 10).split("-").reverse().join("-")}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img src={getLogo(r.homeCode)} alt={r.homeCode} height="30" />
                  <span>{r.home}</span>
                </div>
              </td>
              <td>
                <Link to={`/results/${r.match_id}`}>
                  {r.hgoals}-{r.agoals}
                </Link>
              </td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img src={getLogo(r.awayCode)} alt={r.awayCode} height="30" />
                  <span>{r.away}</span>
                </div>
              </td>
              <td>{r.season}</td>
              <td>
                <span title={outcomes[i]}>{ICONS[outcomes[i]]}</span>
                <span className="mx-2">|</span>
                {previous5(i).map((o, j) => (
                  <span key={j} title={o}>
                    {ICONS[o]}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeamResults;
