import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


export default function Dashboard() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);

  const fetchDocs = async () => {
    const res = await axios.get("https://signature-backend-xd2y.onrender.com/documents", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});
;
    setDocs(res.data);
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const upload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    await axios.post("https://signature-backend-xd2y.onrender.com/upload", formData, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

    setFile(null);
    fetchDocs();
  };

  const signDoc = async (id) => {
  await axios.post(
    `https://signature-backend-xd2y.onrender.com/sign/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  fetchDocs();
};


  const downloadDoc = async (id) => {
  const response = await axios.get(
    `https://signature-backend-xd2y.onrender.com/download/${id}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      responseType: "blob",
    }
  );

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "document.pdf");
  document.body.appendChild(link);
  link.click();
};


  const totalDocs = docs.length;
  const pendingDocs = docs.filter(doc => doc.status === "pending").length;
const signedDocs = docs.filter(doc => doc.status === "signed").length;

const navigate = useNavigate();
const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
};



  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-10">
          ✍ SignPro
        </h2>

        <ul className="space-y-4 text-gray-700">
  <li>
    <Link to="/dashboard" className="hover:text-blue-600">
      Dashboard
    </Link>
  </li>

  <li
  onClick={() => {
    const element = document.getElementById("documents-section");
    element?.scrollIntoView({ behavior: "smooth" });
  }}
  className="hover:text-blue-600 cursor-pointer"
>
  Documents
</li>


  <li>
    <Link to="/settings" className="hover:text-blue-600">
      Settings
    </Link>
  </li>
</ul>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        {/* Navbar */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Digital Signature Dashboard
          </h1>
          <button
  onClick={logout}
  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition"
>
  Logout
</button>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Total Documents</h3>
            
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {totalDocs}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Pending</h3>
            <p className="text-3xl font-bold text-yellow-500 mt-2">
  {pendingDocs}
</p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Signed</h3>
            <p className="text-3xl font-bold text-green-500 mt-2">
  {signedDocs}
</p>

          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h2 className="text-xl font-semibold mb-4">
            Upload Document
          </h2>

          <div className="flex gap-4">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="border p-3 rounded-lg w-full"
            />
            <button
              onClick={upload}
              className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition"
            >
              Upload
            </button>
          </div>
        </div>

        {/* Documents Table */}
        <div id="documents-section" className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Documents
          </h2>

          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="py-3">ID</th>
                <th>Filename</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {docs.map((doc) => (
                <tr
                  key={doc.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-4">{doc.id}</td>
                  <td>{doc.filename}</td>

<td>
  {doc.status === "signed" ? (
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
      Signed
    </span>
  ) : (
    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
      Pending
    </span>
  )}
</td>

<td className="space-x-3">

                    <button
                      onClick={() => signDoc(doc.id)}
                      className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 transition"
                    >
                      Sign
                    </button>

                    <button
                      onClick={() => downloadDoc(doc.id)}
                      className="bg-purple-500 text-white px-4 py-1 rounded hover:bg-purple-600 transition"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
