"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import ResultCard from "@/components/ResultCard";

export default function Upload() {
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    const form = new FormData(e.target);

    const data = {
      amount: form.get("amount"),
      hour: form.get("hour"),
      location: form.get("location"),
      newDevice: form.get("device"),
    };

    const res = await fetch("/api/predict", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const json = await res.json();
    setResult(json.result);
  }

  return (
    <div>
      <Navbar />

      <div className="p-10 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">
          Enter Transaction Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input name="amount" placeholder="Amount"
            className="w-full p-3 border rounded"/>

          <input name="hour" placeholder="Hour (0-23)"
            className="w-full p-3 border rounded"/>

          <select name="location" className="w-full p-3 border rounded">
            <option>Local</option>
            <option>International</option>
          </select>

          <select name="device" className="w-full p-3 border rounded">
            <option value="no">Known Device</option>
            <option value="yes">New Device</option>
          </select>

          <button className="bg-blue-600 text-white px-6 py-3 rounded w-full">
            Detect Fraud
          </button>
        </form>

        {result && <ResultCard result={result} />}
      </div>
    </div>
  );
}