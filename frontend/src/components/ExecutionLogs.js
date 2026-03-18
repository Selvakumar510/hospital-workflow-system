import React from "react";

function ExecutionLogs({ result }) {
  return (
    <div className="logs">
      <h3>✅ Result: {result.result}</h3>

      <h4>📜 Logs:</h4>
      <ul>
        {result.logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

export default ExecutionLogs;