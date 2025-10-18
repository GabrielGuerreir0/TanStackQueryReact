import { useMemo } from "react";
import "./Row.css";

const Row = ({ dados }) => {
  const entries = useMemo(() => Object.entries(dados), [dados]);

  return (
    <div className="row">
      {entries.map(([key, value]) => (
        <div key={key}>{JSON.stringify(value)}</div>
      ))}
    </div>
  );
};

export default Row;
