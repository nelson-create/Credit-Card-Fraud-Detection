"use client";

import { useState } from "react";
import Papa from "papaparse";
import Navbar from "@/components/Navbar";

export default function CSVUpload() {
  const [rows, setRows] = useState([]);
  const [results, setResults] = useState([]);
  const [fileName, setFileName] = useState("");

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => setRows(res.data),
    });
  }

  async function detectFraud() {
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rows),
      });

      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      alert("API request failed.");
    }
  }

  // summary calculation
  const fraudCount = results.filter(r => r.result === "Fraud").length;
  const safeCount = results.filter(r => r.result === "Safe").length;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="p-10 max-w-5xl mx-auto">

        {/* ✅ TEXT COLOR CHANGED HERE */}
        <h2 className="text-3xl font-bold mb-6 text-center text-black">
          Credit Card Fraud Monitoring
        </h2>

        {/* Upload Card */}
        <div className="bg-white rounded-xl shadow-md p-8 text-center border">

          {/* ✅ BUG FIXED: border-black-300 → border-gray-300 */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-500 transition">

            {/* ✅ TEXT COLOR CHANGED HERE */}
            <p className="text-lg font-semibold mb-2 text-black">
              Drag & Drop CSV File
            </p>

            <p className="text-gray-500 mb-4">
              or click below to choose file
            </p>

            <label className="cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition inline-block">
              📁 Choose CSV File
              <input
                type="file"
                accept=".csv"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            {fileName && (
              <p className="mt-3 text-sm text-gray-600">
                Selected file: <span className="font-semibold">{fileName}</span>
              </p>
            )}
          </div>

          <button
            onClick={detectFraud}
            className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Detect Fraud
          </button>
        </div>

        {/* Summary cards */}
        {results.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mt-8 text-center">

            <div className="bg-white p-5 rounded-lg shadow">
              <p className="text-gray-500">Total Transactions</p>
              <p className="text-2xl font-bold">{results.length}</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <p className="text-gray-500">Fraud Detected</p>
              <p className="text-2xl font-bold text-red-600">{fraudCount}</p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <p className="text-gray-500">Safe Transactions</p>
              <p className="text-2xl font-bold text-green-600">{safeCount}</p>
            </div>

          </div>
        )}

        {/* Table */}
        {results.length > 0 && (
          <div className="mt-8 overflow-auto bg-white shadow rounded-lg">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Hour</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Device</th>
                  <th className="p-3">Result</th>
                </tr>
              </thead>

              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="text-center border-t">
                    <td className="p-2">{r.amount}</td>
                    <td className="p-2">{r.hour}</td>
                    <td className="p-2">{r.location}</td>
                    <td className="p-2">{r.device}</td>
                    <td className={
                      r.result === "Fraud"
                        ? "text-red-600 font-bold p-2"
                        : "text-green-600 font-bold p-2"
                    }>
                      {r.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}