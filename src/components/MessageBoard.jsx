import { useEffect, useState } from "react";

function MessageBoard({ onBack }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedMessages =
      JSON.parse(localStorage.getItem("messageBoard")) || [];

    setMessages(savedMessages);
  }, []);

  const handleSubmit = () => {
    if (!name.trim() || !message.trim()) {
      alert("Nama dan pesan wajib diisi");
      return;
    }

    const newMessage = {
      id: Date.now(),
      name,
      message,
      date: new Date().toLocaleDateString("id-ID"),
    };

    const updatedMessages = [newMessage, ...messages];

    setMessages(updatedMessages);

    localStorage.setItem(
      "messageBoard",
      JSON.stringify(updatedMessages)
    );

    setName("");
    setMessage("");
  };

  return (
    <section className="min-h-screen px-5 py-8 bg-soft">
      <div className="max-w-sm mx-auto">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center mb-5"
        >
          ‹
        </button>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold tracking-wide">
            MESSAGE BOARD
          </h2>

          <div className="flex items-center justify-center gap-3 my-3">
            <span className="w-10 h-px bg-[#b99b7b]" />
            <span className="text-[#b99b7b]">♥</span>
            <span className="w-10 h-px bg-[#b99b7b]" />
          </div>

          <p className="text-sm text-[#6b5d51]">
            Sampaikan pesan, kesan, atau harapan untuk Bappeda Litbang Ngawi.
          </p>
        </div>

        <div className="bg-white/85 rounded-2xl shadow-md p-5 mb-6">
          <input
            type="text"
            placeholder="Tulis nama kamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#eadfD2] px-4 py-3 text-sm mb-4 outline-none focus:ring-2 focus:ring-[#b28b67]"
          />

          <textarea
            placeholder="Tulis pesanmu di sini..."
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-[#eadfD2] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#b28b67]"
          />

          <button
            onClick={handleSubmit}
            className="w-full mt-5 py-3 rounded-full bg-[#b28b67] text-white shadow hover:bg-[#9d7654] transition"
          >
            Kirim Pesan
          </button>
        </div>

        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-sm text-gray-500">
              Belum ada pesan.
            </div>
          ) : (
            messages.map((item) => (
              <div
                key={item.id}
                className="bg-white/85 rounded-2xl shadow p-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-[#3f352c]">
                    {item.name}
                  </h4>

                  <span className="text-xs text-gray-500">
                    {item.date}
                  </span>
                </div>

                <p className="text-sm text-[#5c5045] leading-6">
                  {item.message}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default MessageBoard;