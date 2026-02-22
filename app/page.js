import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Navbar />

      <div className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Credit Card Fraud Detection System
        </h2>

        <p className="mb-6">
          Upload transaction details or CSV file to detect fraud.
        </p>

        <div className="flex justify-center gap-4">
          {/* Single transaction */}
          <Link href="/upload">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
              Check Transaction
            </button>
          </Link>

          {/* CSV upload */}
          <Link href="/upload/csv">
            <button className="bg-black text-white px-6 py-3 rounded-lg">
              Upload CSV
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}