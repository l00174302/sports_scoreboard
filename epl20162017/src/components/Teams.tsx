import { useEffect, useState } from "react";

const API = "http://localhost:8000/teams";

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const getLogo = (code: string) =>
  logos[`../assets/logos/${code.toLowerCase()}.png`];

interface Team {
  code: string;
  name: string;
}

function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data: Team[]) => setTeams(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, []);

  const [sortAsc, setSortAsc] = useState(true);

const sortedTeams = [...teams].sort((a, b) =>
  sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
);

  return (
    <div className="container-fluid px-4 py-4">
      <h1>Teams</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th
              onClick={() => setSortAsc(!sortAsc)}
              style={{ cursor: "pointer" }}
            >
              Name {sortAsc ? "^" : "⌄"}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedTeams.map((team) => (
            <tr key={team.code}>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img src={getLogo(team.code)} alt={team.code} height="30" />
                  <span>{team.code}</span>
                </div>
              </td>
              <td>{team.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Teams;
