import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

const API = "http://localhost:8000";

interface RouteInfo {
  description: string;
  path: string;
}

function DefaultPage() {
  const routes: RouteInfo[] = [
    { description: "Get teams", path: "/teams" },
    { description: "Get results", path: "/results" },
    { description: "Get results/464", path: "/results/464" },
    { description: "Get matchShotData/464", path: "/matchShotData/464" },
    { description: "Get resultsByWeek/2016/1", path: "/results/2016/1" },
    { description: "Get table/2016", path: "/table/2016" },
    {
      description: "Get resultsByTeam/Chelsea/2016",
      path: "/resultsByTeam/Chelsea/2016",
    },
  ];

  const [selected, setSelected] = useState<string | null>(null);
  const [json, setJson] = useState("");

const getRoute = async (path: string) => {
  setSelected(path);
  const url = `${API}${path}`;
  try {
    const res = await fetch(url);
    const text = await res.text();
    console.log(url, "status", res.status, text.slice(0, 200));
    const data = JSON.parse(text);
    setJson(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Failed for", url, err);
    setJson(
      `Error for ${url}: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
};

  return (
    <div className="container-fluid px-4 py-4">
      <h1>Routes</h1>

      <table className="table">
        <thead>
          <tr>
            <th>Description</th>
            <th>Route</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {routes.map((r) => (
            <tr key={r.path}>
              <td>{r.description}</td>
              <td>
                <a href={`${API}${r.path}`} target="_blank" rel="noreferrer">
                  {r.path}
                </a>
              </td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => getRoute(r.path)}
                >Get
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <p>JSON Response for route {selected ?? "/"}</p>

      <pre
        className="border p-3"
        style={{ maxHeight: "400px", overflow: "auto" }}
      >
        {json}
      </pre>
    </div>
  );
}

export default DefaultPage;