import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const steps = [
    { id: 1, title: "Signup", desc: "Create your account to get started." },
    { id: 2, title: "Login", desc: "Securely access your dashboard." },
    { id: 3, title: "Predict Upstream", desc: "Analyze emissions in the supply chain." },
    { id: 4, title: "Suggestions", desc: "Get personalized recommendations to reduce impact." },
    { id: 5, title: "Predict Downstream", desc: "Track product lifecycle emissions." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <header className="bg-green-100 py-16 px-6 text-center">
        <motion.h1
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Understand & Reduce Your Carbon Footprint 🌍
        </motion.h1>
        <motion.p
          className="text-lg text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Our platform helps you calculate the environmental impact of your activities 
          and provides actionable suggestions to reduce carbon emissions.
        </motion.p>
        <div className="mt-6">
          <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl shadow-lg">
            Get Started
          </Button>
        </div>
      </header>

      {/* Workflow Section */}
      <section className="bg-white py-12 px-6">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
          How It Works
        </h2>
        <div className="overflow-x-auto flex gap-6 px-4 py-4 scrollbar-hide">
          {steps.map((step, idx) => (
            <Card key={step.id} className="min-w-[220px] shadow-md">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <div className="text-xl font-bold text-green-600 mb-2">
                  {step.title}
                </div>
                <p className="text-sm text-gray-600">{step.desc}</p>
                {idx !== steps.length - 1 && (
                  <ArrowRight className="mt-3 text-gray-400" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} GreenImpact Solutions. All rights reserved.</p>
          <p>Contact: support@greenimpact.com</p>
        </div>
      </footer>
    </div>
  );
}
