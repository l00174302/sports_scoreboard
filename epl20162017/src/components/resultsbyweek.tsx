import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/results";
const MAX_WEEK = 38;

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

function ResultsByWeek() {
  const [season, setSeason] = useState("2016");
  const [week, setWeek] = useState(1);

  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    fetch(`${API}/${season}/${week}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok)
          throw new Error(data.error || `Request failed (${res.status})`);
        return data;
      })
      .then((data: Result[]) => setResults(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [season, week]);


  return (
    <div className="container-fluid px-4 py-4">
      <h1>
        {season} - Week {week}
      </h1>
      <div>
        {["2016", "2017"].map((s) => (
          <span key={s} className="me-3">
            <input
              type="radio"
              id={s}
              name="season"
              value={s}
              checked={season === s}
              onChange={() => setSeason(s)}
            />{" "}
            <label htmlFor={s}>{s}</label>
          </span>
        ))}
      </div>
      <hr />
      <button
        className="btn btn-outline-primary btn-sm"
        disabled={week <= 1}
        onClick={() => setWeek(week - 1)}
      >
        Prev
      </button>{" "}
      <span>Week {week}</span>{" "}
      <button
        className="btn btn-outline-primary btn-sm"
        disabled={week >= MAX_WEEK}
        onClick={() => setWeek(week + 1)}
      >
        Next
      </button>
      <hr />
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Home</th>
            <th>Score</th>
            <th>Away</th>
            <th>Season</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.match_id}>
              <td>{r.date.slice(0, 10).split("-").reverse().join("-")}</td>
              <td>
                <img src={getLogo(r.homeCode)} alt={r.home} width="30" />{" "}
                {r.home}
              </td>
              <td>
                <Link to={`/results/${r.match_id}`}>
                  {r.hgoals}-{r.agoals}
                </Link>
              </td>
              <td>
                <img src={getLogo(r.awayCode)} alt={r.away} width="30" />{" "}
                {r.away}
              </td>
              <td>{r.season}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ResultsByWeek;
