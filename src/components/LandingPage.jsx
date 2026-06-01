function LandingPage({ onStart }) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-10 bg-soft">
      <div className="w-full max-w-sm text-center relative">
        <img
          src={`${import.meta.env.BASE_URL}logo-ngawi.png`}
          alt="Logo Ngawi"
          className="w-24 h-24 object-contain mx-auto mb-8"
        />

        <p className="font-script text-4xl text-[#9b7653] mb-2">
          Untuk
        </p>

        <h1 className="text-3xl font-serif font-bold tracking-wide leading-tight">
          BAPPEDA LITBANG NGAWI
        </h1>

        <div className="flex items-center justify-center gap-3 my-5">
          <span className="w-16 h-px bg-[#b99b7b]" />
          <span className="text-[#b99b7b] text-xl">♥</span>
          <span className="w-16 h-px bg-[#b99b7b]" />
        </div>

        <p className="text-sm leading-7 text-[#5c5045] mb-8">
          Terima kasih atas kesempatan, bimbingan, dan pengalaman berharga
          selama kami menjalani magang. Semoga setiap langkah Bappeda Litbang
          Ngawi selalu membawa kemajuan dan kebermanfaatan.
        </p>

        <button
          onClick={onStart}
          className="px-8 py-3 rounded-full bg-[#b28b67] text-white shadow-lg hover:bg-[#9d7654] transition active:scale-95"
        >
          Klik untuk Mulai
        </button>
      </div>
    </section>
  );
}

export default LandingPage;