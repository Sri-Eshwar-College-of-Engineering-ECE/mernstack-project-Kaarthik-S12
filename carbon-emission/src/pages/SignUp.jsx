import { useState } from "react";
import Navbar from "../Components/Navbar";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://10.52.214.25/api/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Signup failed. Please try again.");
      }

      const data = await response.json();

      // If backend sends a success flag
      if (data.success) {
        alert("Signup successful!");
        navigate("/login"); // redirect to login page
      } else {
        alert(data.message || "Signup failed!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-gradient-to-b from-white to-emerald-50">
        {/* Decorative creative background blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-100/40 blur-2xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-emerald-100/60 bg-white/60 backdrop-blur-lg shadow-[0_8px_30px_rgba(2,6,23,0.06)]">
              <div className="p-6 sm:p-8">
                <h2 className="text-center text-2xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-400 mb-6">
                  Create your account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Username / Email</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Password</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-emerald-900/90">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                      className="w-full rounded-xl bg-white/60 px-4 py-2.5 text-emerald-900 placeholder-emerald-900/40 ring-1 ring-emerald-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/70 transition-shadow duration-300"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-b from-emerald-600/90 to-emerald-700/90 px-4 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/20 hover:from-emerald-700/90 hover:to-emerald-800/90 active:from-emerald-800/90 active:to-emerald-900/90 transition-colors duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                    disabled={loading}
                  >
                    {loading ? "Signing Up..." : "Sign Up"}
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-emerald-900/80">
                  Already have an account?{" "}
                  <Link to="/login" className="font-semibold text-emerald-700 hover:text-emerald-800 underline-offset-4 hover:underline">
                    Login
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
