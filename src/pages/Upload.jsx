import api from "../api";
import React from "react";


export default function Upload() {
  const upload = async (e) => {
    const file = e.target.files[0];
    const form = new FormData();
    form.append("file", file);
    await api.post("/upload", form);
    alert("Uploaded successfully");
  };

  return (
    <div className="p-8">
      <input type="file" onChange={upload} />
    </div>
  );
}
