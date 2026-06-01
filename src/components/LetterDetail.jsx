function LetterDetail({ member, onBack }) {
  return (
    <section className="min-h-screen px-5 py-8 bg-soft">
      <div className="max-w-sm mx-auto">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center mb-5"
        >
          ‹
        </button>

        <h2 className="text-center text-xl font-bold tracking-wide mb-6">
          LETTER CARD
        </h2>

        <div className="bg-white/85 rounded-2xl shadow-xl border border-[#eadfD2] p-6 relative">
          <div className="absolute top-4 right-4 text-2xl text-[#b28b67]">
            ♡
          </div>

          <div className="bg-[#f5eadc] p-2 shadow-md w-40 rotate-[-4deg] mb-6">
            <img
              src={member.photo}
              alt={member.name}
              className="w-full h-40 object-cover"
            />
          </div>

          <p className="font-script text-4xl text-[#9b7653] mb-4">
            Untuk {member.name}
          </p>

          <p className="text-sm leading-7 text-[#5c5045]">
            {member.message}
          </p>

          <p className="text-right mt-8 text-sm text-[#7a6b5f]">
            — Galuh Cantik ♥
          </p>
        </div>
      </div>
    </section>
  );
}

export default LetterDetail;