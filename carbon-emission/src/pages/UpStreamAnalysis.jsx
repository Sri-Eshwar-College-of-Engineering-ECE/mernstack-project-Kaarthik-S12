import { useState } from "react";
import NavBar1 from "../Components/NavBar1";

export default function UpStreamAnalysis() {
  const [product, setProduct] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://10.52.214.25/api/predict/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction");
      }

      const data = await response.json();
      setResult(data); // Set API response to result
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar1 />
      <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-gradient-to-b from-white to-emerald-50">
        {/* Decorative creative background blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-100/40 blur-2xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg shadow-[0_8px_30px_rgba(2,6,23,0.06)]">
              <div className="p-6 sm:p-8">
                <h2 className="text-center text-2xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-400 mb-6">Upstream CO₂ Analysis</h2>

                {/* Input Form */}
                <form onSubmit={handleSubmit} className="flex gap-3 sm:gap-4 mb-6">
                  <input
                    type="text"
                    placeholder="Enter product name"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    required
                    className="flex-1 rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 active:from-emerald-800/90 active:to-emerald-900/90 transition-colors duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 whitespace-nowrap"
                    disabled={loading}
                  >
                    {loading ? "Analyzing..." : "Analyze"}
                  </button>
                </form>

                {/* Results Section */}
                {result && (
                  <div className="space-y-6">
                    {/* Predicted vs Actual */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg p-5 text-center">
                        <h3 className="text-lg font-semibold text-emerald-900/90">Predicted CO₂</h3>
                        <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.predicted_co2_kg} kg</p>
                      </div>
                      <div className="rounded-xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg p-5 text-center">
                        <h3 className="text-lg font-semibold text-emerald-900/90">Actual CO₂</h3>
                        <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.actual_co2_kg} kg</p>
                      </div>
                    </div>

                    {/* Hotspot Breakdown */}
                    <div className="rounded-2xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg p-6">
                      <h3 className="text-lg font-semibold text-emerald-900/90 mb-3">Hotspot Breakdown</h3>
                      <ul className="space-y-2">
                        {Object.entries(result.hotspot_breakdown_kg).map(([key, value], i) => (
                          <li key={i} className="flex items-center justify-between rounded-lg bg-emerald-50/60 p-3 ring-1 ring-emerald-100/60">
                            <span className="font-medium text-emerald-900/90">{key}</span>
                            <span className="font-semibold text-slate-900">{value} kg</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Reduction Suggestions */}
                    <div className="rounded-2xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg p-6">
                      <h3 className="text-lg font-semibold text-emerald-900/90 mb-3">Reduction Suggestions</h3>
                      <ul className="list-disc list-inside space-y-2 text-emerald-900/90">
                        {result.reduction_suggestions.map((item, i) => (
                          <li key={i} className="pl-2">{item.reduction_suggestions}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
