function AboutUs({ onBack }) {
  return (
    <section className="min-h-screen px-5 py-8 bg-soft">
      <div className="max-w-sm mx-auto">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center mb-5"
        >
          ‹
        </button>

        <div className="text-center">
          <h2 className="text-xl font-bold tracking-wide">ABOUT ME</h2>

          <div className="flex items-center justify-center gap-3 my-3">
            <span className="w-10 h-px bg-[#b99b7b]" />
            <span className="text-[#b99b7b]">♥</span>
            <span className="w-10 h-px bg-[#b99b7b]" />
          </div>

          <div className="bg-white/85 rounded-2xl shadow-md p-6 mt-6">
            <img
              src={`${import.meta.env.BASE_URL}aboutme.jpeg`}
              alt="Galuh"
              className="w-32 h-32 mx-auto rounded-full object-cover border-[5px] border-[#d8c2a7] shadow-lg mb-5"
            />

            <p className="font-script text-4xl text-[#9b7653] mb-4">
              Tentang Galuh Cantik
            </p>

            <p className="text-sm leading-7 text-[#5c5045]">
              Halloo Ibu dan Bapak semuanya ♥
              <br />
              <br />
              Perkenalkan, saya Galuh, mahasiswa yang berkesempatan
              melaksanakan kegiatan magang di Bappeda Litbang Ngawi.
              <br />
              <br />
              Melalui kartu digital sederhana ini, saya ingin menyampaikan rasa
              terima kasih yang sebesar-besarnya atas ilmu, arahan, bimbingan,
              serta pengalaman berharga yang telah diberikan selama masa
              magang.
              <br />
              <br />
              Banyak pelajaran dan kenangan yang akan selalu saya ingat dan
              menjadi bekal berharga untuk perjalanan saya ke depannya.
              <br />
              <br />
              Terima kasih karena telah menerima, membimbing, dan memberikan
              pengalaman yang begitu berarti.
              <br />
              <br />
              Lopyuuu semuaaaa ♥
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;