import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:8000/results";

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

interface Results {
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

function Results() {
  const [results, setResults] = useState<Results[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data: Results[]) => setResults(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, []);



  return (
    <div className="container-fluid px-4 py-4">
      <h1>Results</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Home</th>
            <th></th>
            <th>Away</th>
            <th>Season</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.match_id}>
              <td>{result.date.slice(0, 10).split("-").reverse().join("-")}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={getLogo(result.homeCode)}
                    alt={result.homeCode}
                    height="30"
                  />
                  <span>{result.home}</span>
                </div>
              </td>
              <td>
                <Link to={`/results/${result.match_id}`}>
                  {result.hgoals}-{result.agoals}
                </Link>
              </td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={getLogo(result.awayCode)}
                    alt={result.awayCode}
                    height="30"
                  />
                  <span>{result.away}</span>
                </div>
              </td>
              <td>{result.season}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Results;
