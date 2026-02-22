export default function ResultCard({ result }) {
  return (
    <div className="mt-6 p-6 rounded-xl shadow-lg bg-white text-center">
      <h2 className="text-xl font-bold">Prediction Result</h2>

      <p className={`mt-3 text-2xl font-bold 
        ${result === "Fraud" ? "text-red-600" : "text-green-600"}`}>
        {result}
      </p>
    </div>
  );
}