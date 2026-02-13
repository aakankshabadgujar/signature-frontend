import React from "react";

export default function Card({ title }) {
  return (
    <div className="p-6 bg-white rounded shadow text-center font-medium">
      {title}
    </div>
  );
}
