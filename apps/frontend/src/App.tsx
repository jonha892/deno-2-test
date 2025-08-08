import { useEffect, useState } from "react";
import { greet } from "shared/mod.ts"; // geteilter Code aus packages/shared

type Health = { ok: boolean; time: string };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [msg, setMsg] = useState<string>(greet("React + Vite"));

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(setHealth)
      .catch(console.error);
  }, []);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>⚡ React + Vite + Deno</h1>
      <p>{msg}</p>
      <pre>
        <code>{JSON.stringify(health, null, 2)}</code>
      </pre>
    </div>
  );
}