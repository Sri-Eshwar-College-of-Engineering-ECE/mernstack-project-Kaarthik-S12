
import './App.css'
import KeralaMap from './KeralaMap'

function App() {
const people = [
  // ✅ Trivandrum (4 individuals → hotspot, red)
  {
    lat: 8.5241, lng: 76.9366,
    healthId: "TVM-1001", name: "Ramesh Kumar", age: 32, gender: "Male",
    district: "Trivandrum", localAddress: "MG Road, Trivandrum",
    lastCheckupDate: "2025-09-15",
    vaccinationStatus: { "COVID-19": "2 doses", Flu: "1 dose" },
    symptoms: [{ date: "2025-09-15", symptom: "Fever", severity: "Mild", notes: "Self-reported" }],
    doctorNotes: "Routine checkup done."
  },
  {
    lat: 8.5244, lng: 76.9377,
    healthId: "TVM-1002", name: "Meera Nair", age: 28, gender: "Female",
    district: "Trivandrum", localAddress: "Palayam, Trivandrum",
    lastCheckupDate: "2025-09-10",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "No health issues reported."
  },
  {
    lat: 8.5241, lng: 76.9366,
    healthId: "TVM-1003", name: "Arjun Das", age: 40, gender: "Male",
    district: "Trivandrum", localAddress: "Vellayambalam, Trivandrum",
    lastCheckupDate: "2025-08-28",
    vaccinationStatus: { "COVID-19": "1 dose" },
    symptoms: [{ date: "2025-08-28", symptom: "Cough", severity: "Moderate", notes: "Visited clinic" }],
    doctorNotes: "Recommended rest."
  },
  {
    lat: 8.5260, lng: 76.9400,
    healthId: "TVM-1004", name: "Lekha Pillai", age: 55, gender: "Female",
    district: "Trivandrum", localAddress: "Kazhakoottam, Trivandrum",
    lastCheckupDate: "2025-09-12",
    vaccinationStatus: { "COVID-19": "2 doses", "Flu": "1 dose" },
    symptoms: [],
    doctorNotes: "Stable condition."
  },

  // ✅ Kozhikode (3 → red)
  {
    lat: 11.2588, lng: 75.7804,
    healthId: "CLT-2001", name: "Sameer Ali", age: 36, gender: "Male",
    district: "Kozhikode", localAddress: "Mavoor Road, Kozhikode",
    lastCheckupDate: "2025-09-05",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [{ date: "2025-09-05", symptom: "Headache", severity: "Mild", notes: "Self-reported" }],
    doctorNotes: "Normal."
  },
  {
    lat: 11.2588, lng: 75.7804,
    healthId: "CLT-2002", name: "Anjali Menon", age: 30, gender: "Female",
    district: "Kozhikode", localAddress: "Kallayi, Kozhikode",
    lastCheckupDate: "2025-09-07",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "Fit and healthy."
  },
  {
    lat: 11.2590, lng: 75.7820,
    healthId: "CLT-2003", name: "Hari Prasad", age: 48, gender: "Male",
    district: "Kozhikode", localAddress: "Kottooli, Kozhikode",
    lastCheckupDate: "2025-09-01",
    vaccinationStatus: { "COVID-19": "2 doses", Flu: "1 dose" },
    symptoms: [],
    doctorNotes: "BP checkup done."
  },

  // ✅ Ernakulam (2 → orange)
  {
    lat: 9.9816, lng: 76.2999,
    healthId: "EKM-3001", name: "Joseph Mathew", age: 42, gender: "Male",
    district: "Ernakulam", localAddress: "Marine Drive, Kochi",
    lastCheckupDate: "2025-09-14",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "Routine checkup done."
  },
  {
    lat: 9.9820, lng: 76.3010,
    healthId: "EKM-3002", name: "Divya Suresh", age: 29, gender: "Female",
    district: "Ernakulam", localAddress: "Vyttila, Kochi",
    lastCheckupDate: "2025-09-16",
    vaccinationStatus: { "COVID-19": "2 doses", "Flu": "1 dose" },
    symptoms: [],
    doctorNotes: "Healthy."
  },

  // ✅ Kottayam (1 → yellow)
  {
    lat: 9.5916, lng: 76.5223,
    healthId: "KTM-4001", name: "Sujith Raj", age: 38, gender: "Male",
    district: "Kottayam", localAddress: "Near Railway Station, Kottayam",
    lastCheckupDate: "2025-09-08",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "Normal."
  },

  // ✅ Kollam (1 → yellow)
  {
    lat: 8.8932, lng: 76.6141,
    healthId: "KLM-5001", name: "Geetha Amma", age: 60, gender: "Female",
    district: "Kollam", localAddress: "Asramam, Kollam",
    lastCheckupDate: "2025-09-03",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [{ date: "2025-09-03", symptom: "Joint Pain", severity: "Moderate", notes: "Clinic visit" }],
    doctorNotes: "Advised physiotherapy."
  },

  // ✅ Malappuram (2 → orange)
  {
    lat: 11.0739, lng: 76.0620,
    healthId: "MLP-6001", name: "Rahul P", age: 25, gender: "Male",
    district: "Malappuram", localAddress: "Manjeri, Malappuram",
    lastCheckupDate: "2025-09-11",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "Fit."
  },
  {
    lat: 11.0687, lng: 76.0598,
    healthId: "MLP-6002", name: "Naseema Beevi", age: 50, gender: "Female",
    district: "Malappuram", localAddress: "Tirur, Malappuram",
    lastCheckupDate: "2025-09-06",
    vaccinationStatus: { "COVID-19": "2 doses", Flu: "1 dose" },
    symptoms: [],
    doctorNotes: "Normal checkup."
  },

  // ✅ Thrissur (1 → yellow)
  {
    lat: 10.5276, lng: 76.2144,
    healthId: "TSR-7001", name: "Manoj Varghese", age: 47, gender: "Male",
    district: "Thrissur", localAddress: "Swaraj Round, Thrissur",
    lastCheckupDate: "2025-09-02",
    vaccinationStatus: { "COVID-19": "2 doses" },
    symptoms: [],
    doctorNotes: "Healthy."
  }
];



  return (
    <>
      <KeralaMap people={people} />

    </>
  )
}

export default App
