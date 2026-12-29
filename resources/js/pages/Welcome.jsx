import React from "react";

export default function Welcome({ dbCount }) {
  return (
    <main>
      <h1>Laravel + Inertia + React + Mix</h1>
      <p>Migrations table rows: {dbCount}</p>
    </main>
  );
}
