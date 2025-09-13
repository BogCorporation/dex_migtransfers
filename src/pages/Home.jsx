import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Добро пожаловать в DEX Remittance</h1>
      <p className="mb-6">Децентрализованные переводы мигрантов с помощью Solana.</p>
      <Link
        to="/transfer"
        className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-600"
      >
        Начать перевод
      </Link>
    </div>
  );
}
