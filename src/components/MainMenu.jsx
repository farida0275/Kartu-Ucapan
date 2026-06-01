import MenuCard from "./MenuCard";

function MainMenu({ onOpenMemory, onOpenLetter, onOpenAbout }) {
  return (
    <section className="min-h-screen px-5 py-8 bg-soft relative">
      <div className="max-w-sm mx-auto">
        <div className="text-center mb-8">
          <p className="font-script text-4xl text-[#9b7653]">
            Selamat Datang!
          </p>

          <div className="flex items-center justify-center gap-3 my-3">
            <span className="w-10 h-px bg-[#b99b7b]" />
            <span className="text-[#b99b7b]">♥</span>
            <span className="w-10 h-px bg-[#b99b7b]" />
          </div>

          <p className="text-sm mt-3 text-[#6b5d51]">
            Pilih menu di bawah ini untuk melihat kenangan dan pesan kesan.
          </p>

          <p className="text-xs mt-2 text-[#9b7653] italic">
            Klik ikon 🎵 di pojok kanan atas untuk memutar musik.
          </p>
        </div>

        <div className="space-y-4">
          <MenuCard
            icon="📷"
            title="Memory Card"
            description="Galeri foto selama magang"
            onClick={onOpenMemory}
          />

          <MenuCard
            icon="✉️"
            title="Letter Card"
            description="Surat dari Galuh Cantik"
            onClick={onOpenLetter}
          />

          <MenuCard
            icon="👥"
            title="About Me"
            description="Profil singkat pengirim surat"
            onClick={onOpenAbout}
          />
        </div>

        <p className="text-center mt-10 font-script text-2xl text-[#9b7653]">
          Terima kasih ♥
        </p>
      </div>
    </section>
  );
}

export default MainMenu;