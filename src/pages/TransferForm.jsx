import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TransferForm() {
  const [amount, setAmount] = useState("");
  const [receiver, setReceiver] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // имитация запроса на backend
    const fakeResponse = { status: "В обработке", txHash: "abc123xyz" };
    navigate("/status", { state: fakeResponse });
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl mb-4">Сделать перевод</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          placeholder="Сумма"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="Телефон / Email / Wallet ID получателя"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          className="border p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Отправить
        </button>
      </form>
    </div>
  );
}
