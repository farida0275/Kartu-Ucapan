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
            <div className="w-20 h-20 mx-auto rounded-full bg-[#efe2d1] flex items-center justify-center text-4xl mb-5">
              👥
            </div>

            <p className="font-script text-4xl text-[#9b7653] mb-4">
              Tentang Galuh Cantik
            </p>

            <p className="text-sm leading-7 text-[#5c5045]">
              Halloo ibu, bapak semuaaa
              Disini saya merupakan mahasiswa yang berkesempatan melaksanakan magang di Bappeda Litbang Ngawi.
              Melalui kartu digital ini, saya ingin
              menyampaikan rasa terima kasih atas ilmu, arahan, dan pengalaman
              yang telah diberikan selama masa magang.
              Dan saya juga mau menyampikan lopyuuu semuaaaa ♥. 
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;