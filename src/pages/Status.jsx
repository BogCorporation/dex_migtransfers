import { useLocation, Link } from "react-router-dom";

export default function Status() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="p-6">
        <p>Нет данных о переводе.</p>
        <Link to="/transfer" className="text-blue-500 underline">Назад</Link>
      </div>
    );
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl mb-4">Статус перевода</h2>
      <p>Статус: {state.status}</p>
      {state.txHash && (
        <a
          href={`https://explorer.solana.com/tx/${state.txHash}?cluster=devnet`}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline block mt-2"
        >
          Смотреть в Solana Explorer
        </a>
      )}
      <Link to="/" className="block mt-4 text-gray-600 underline">
        На главную
      </Link>
    </div>
  );
}
