function LetterCard({ members, onBack, onSelectMember }) {
  const placeholder = (
    <div className="w-12 h-12 bg-[#efe2d1] rounded-full flex items-center justify-center text-xl">
      👤
    </div>
  );

  return (
    <section className="min-h-screen px-5 py-8 bg-soft">
      <div className="max-w-md mx-auto">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white shadow mb-5 flex items-center justify-center">‹</button>
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold tracking-wide">LETTER CARD</h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <span className="w-10 h-px bg-[#b99b7b]" />
            <span className="text-[#b99b7b]">♥</span>
            <span className="w-10 h-px bg-[#b99b7b]" />
          </div>
          <p className="text-sm text-[#6b5d51]">Pilih nama anggota untuk membaca letter card pribadi.</p>
        </div>
        <div className="space-y-3">
          {members.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectMember(member)}
              className="w-full bg-white/85 rounded-full p-3 shadow flex items-center gap-4 hover:shadow-md transition"
            >
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  onError={(e) => e.currentTarget.src = ""}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#d8c2a7]"
                />
              ) : (
                placeholder
              )}
              <span className="font-semibold flex-1 text-left">{member.name}</span>
              <span className="text-[#b28b67] text-xl">›</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LetterCard;