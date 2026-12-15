import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = "http://localhost:8000/results";

interface Match {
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
const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

function MatchDetail() {
  const { id } = useParams();
  const [match, setMatch] = useState<Match | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API}/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data: Match) => setMatch(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [id]);

  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (!match) return <p className="m-4">Loading...</p>;

  return (
    <div className="container-fluid px-4 py-4">
      <h1>
        {match.home} V {match.away}
      </h1>
      <hr />
      <svg viewBox="0 0 800 500" width="50%" height="50%">
        <rect x="0" y="0" width="800" height="500" fill="#FFFFFF" />
        {/* pitch outline and halfway line */}
        <rect
          x="50"
          y="50"
          width="700"
          height="400"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <line
          x1="400"
          y1="50"
          x2="400"
          y2="450"
          stroke="#000000"
          strokeWidth="2"
        />
        <circle
          cx="400"
          cy="250"
          r="60"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <circle cx="400" cy="250" r="3" fill="#000000" />
        {/* left penalty area, six-yard box, spot, corners */}
        <rect
          x="50"
          y="140"
          width="100"
          height="220"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <rect
          x="50"
          y="195"
          width="35"
          height="110"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <circle cx="120" cy="250" r="2.5" fill="#000000" />
        <path
          d="M 50 60 A 10 10 0 0 1 60 50"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <path
          d="M 50 440 A 10 10 0 0 0 60 450"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        {/* right penalty area, six-yard box, spot, corners */}
        <rect
          x="650"
          y="140"
          width="100"
          height="220"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <rect
          x="715"
          y="195"
          width="35"
          height="110"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <circle cx="680" cy="250" r="2.5" fill="#000000" />
        <path
          d="M 740 50 A 10 10 0 0 1 750 60"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
        <path
          d="M 750 440 A 10 10 0 0 0 740 450"
          fill="none"
          stroke="#000000"
          strokeWidth="2"
        />
      </svg>

      <hr />
      <h2>Match Details</h2>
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
          <tr>
            <td>{match.date.slice(0, 10).split("-").reverse().join("-")}</td>
            <td>
              <img
                src={getLogo(match.homeCode)}
                alt={match.homeCode}
                height="30"
              />
              {match.home}
            </td>
            <td>
              ({match.hXgoals}) 
              <Link to={`/matchShotData/${match.match_id}`}>
                {match.hgoals}-{match.agoals}
              </Link>
               ({match.aXgoals})
            </td>
            <td>{match.away}</td>
            <td>{match.season}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default MatchDetail;
