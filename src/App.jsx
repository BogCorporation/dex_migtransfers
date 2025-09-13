import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import TransferForm from "./pages/TransferForm";
import Status from "./pages/Status";

export default function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex justify-between">
        <Link to="/" className="font-bold">DEX Remittance</Link>
        <div className="space-x-4">
          <Link to="/">Главная</Link>
          <Link to="/transfer">Перевод</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transfer" element={<TransferForm />} />
        <Route path="/status" element={<Status />} />
      </Routes>
    </Router>
  );
}
