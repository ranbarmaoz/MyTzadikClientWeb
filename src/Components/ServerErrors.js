import React from "react";

const parseErrors = (payload) => {
  if (!payload) return null;
  if (typeof payload === "string") return [payload];
  // payload like { errors: { Field: ["msg"] } }
  if (payload.errors && typeof payload.errors === "object") {
    return Object.values(payload.errors).flat();
  }
  if (Array.isArray(payload)) return payload;
  // fallback
  return [payload.message || JSON.stringify(payload)];
};

const ServerErrors = ({ payload, style, className }) => {
  const messages = parseErrors(payload);
  if (!messages || messages.length === 0) return null;

  return (
    <div className={className} style={{ color: "crimson", marginTop: 8, ...style }}>
      {messages.map((m, i) => (
        <div key={i} style={{ fontSize: 14 }}>
          {m}
        </div>
      ))}
    </div>
  );
};

export default ServerErrors;
