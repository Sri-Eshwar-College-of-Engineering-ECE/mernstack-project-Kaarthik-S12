import { useState } from "react";
import NavBar1 from "../Components/NavBar1";

export default function VehicleCarbonEmission() {
  const [formData, setFormData] = useState({
    vehicle: "",
    fuel: "",
    source_city: "",
    destination_city: "",
  });
  const [predictedCo2, setPredictedCo2] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://10.52.214.25/api/predictdown/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch prediction");
      }

      const data = await response.json();
      setPredictedCo2(data.predicted_co2_kg); // show only predicted CO₂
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
          <div className="mx-auto max-w-lg relative">
            <div className="rounded-2xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg shadow-[0_8px_30px_rgba(2,6,23,0.06)]">
              <div className="p-6 sm:p-8">
                <h2 className="text-center text-2xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-400 mb-6">Vehicle Carbon Emission Predictor</h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Vehicle */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Vehicle</label>
                    <select
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    >
                      <option value="">Select Vehicle</option>
                      <option value="Car">Car</option>
                      <option value="Bus">Bus</option>
                      <option value="Bike">Bike</option>
                      <option value="Truck">Truck</option>
                    </select>
                  </div>

                  {/* Fuel */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Fuel</label>
                    <select
                      name="fuel"
                      value={formData.fuel}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    >
                      <option value="">Select Fuel</option>
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="CNG">CNG</option>
                      <option value="Electric">Electric</option>
                    </select>
                  </div>

                  {/* Source City */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Source City</label>
                    <input
                      type="text"
                      name="source_city"
                      value={formData.source_city}
                      onChange={handleChange}
                      placeholder="Enter source city"
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    />
                  </div>

                  {/* Destination City */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Destination City</label>
                    <input
                      type="text"
                      name="destination_city"
                      value={formData.destination_city}
                      onChange={handleChange}
                      placeholder="Enter destination city"
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-4 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 active:from-emerald-800/90 active:to-emerald-900/90 transition-colors duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                    disabled={loading}
                  >
                    {loading ? "Predicting..." : "Predict CO₂"}
                  </button>
                </form>

                {/* Result Popup */}
                {predictedCo2 !== null && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-emerald-950/20 backdrop-blur-sm">
                    <div className="rounded-2xl border border-emerald-100/60 bg-white/70 backdrop-blur-lg w-full max-w-sm text-center shadow-[0_8px_30px_rgba(2,6,23,0.10)]">
                      <div className="p-6 sm:p-8">
                        <h3 className="text-lg font-semibold text-emerald-900/90 mb-2">Predicted CO₂ Emission</h3>
                        <p className="text-3xl font-extrabold text-slate-900">{predictedCo2} kg</p>
                        <button
                          onClick={() => setPredictedCo2(null)}
                          className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                        >
                          Close
                        </button>
                      </div>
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
