import SignUp from "./pages/SignUp"
import Login from "./pages/Login";
import VE from "./pages/VehicleCarbonEmission"
import US from "./pages/UpStreamAnalysis"
import { BrowserRouter,Routes, Route } from "react-router-dom";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upstream" element={<US />} />
        <Route path="/downstream" element={<VE />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      </BrowserRouter>
  )
}

export default App
