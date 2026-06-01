import { useState, useRef } from "react";
import "./App.css";
import LandingPage from "./components/LandingPage";
import MainMenu from "./components/MainMenu";
import MemoryCard from "./components/MemoryCard";
import LetterCard from "./components/LetterCard";
import LetterDetail from "./components/LetterDetail";
import AboutUs from "./components/AboutUs";
import MessageBoard from "./components/MessageBoard";

function App() {
  const [page, setPage] = useState("landing");
  const [selectedMember, setSelectedMember] = useState(null);

  const audioRef = useRef(null);
const [isPlaying, setIsPlaying] = useState(false);

const startMusic = () => {
  if (audioRef.current && !isPlaying) {
    audioRef.current.volume = 0.3;
    audioRef.current.play();
    setIsPlaying(true);
  }
};

const toggleMusic = () => {
  if (!audioRef.current) return;

  if (isPlaying) {
    audioRef.current.pause();
  } else {
    audioRef.current.play();
  }

  setIsPlaying(!isPlaying);
};

 const members = [
  {
    id: 1,
    name: "Bu Nurul",
    photo: `${import.meta.env.BASE_URL}members/BuNurul.png`,
    message:
      "Assalamu'alaikum Bu Nurul Cantiikk, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas bimbingan, arahan, dan ilmu yang telah Ibu berikan selama saya melaksanakan magang. Semoga Ibu selalu diberikan kesehatan dan keberkahan dalam setiap langkahnya yaa. Dan semoga anak keduanya(saya gatau gimana nulis nama panggilannya bu. hhee) bisa segera lancar bahasa kromo Aamiin. Lopyuu Bu Nuruul ♥",
  },
  {
    id: 2,
    name: "Bu Lilik",
    photo: `${import.meta.env.BASE_URL}members/BuLilik.png`,
    message:
      "Assalamu'alaikum Bu Lilik Baiikkkk, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas perhatian, dukungan, dan pengalaman berharga yang telah Ibu berikan selama saya melaksanakan magang. Semoga Ibu selalu diberikan kesehatan dan keberkahan dalam setiap langkahnya yaa. Dan semoga Anaknya makin ganteng dan sayang keluarga Aamiin. Lopyuu Bu Lilik ♥",
  },
  {
    id: 3,
    name: "Bu Mimin",
    photo: `${import.meta.env.BASE_URL}members/BuMimin.png`,
    message:
      "Assalamu'alaikum Bu Mimin Baiiiikkk, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas bimbingan, arahan, dan ilmu yang telah Ibu berikan selama saya melaksanakan magang. Semoga Ibu selalu diberikan kesehatan dan keberkahan dalam setiap langkahnya yaa. Dan semoga Anaknya bisa meraih cita-cita yang diinginkan setinggi orangnyaa (doakan saya biar bisa tinggi juga ya bu) Aamiin. Lopyuu Bu Mimin ♥",
  },
  {
    id: 4,
    name: "Bu Vita",
    photo: `${import.meta.env.BASE_URL}members/BuVita.png`,
    message:
      "Halloo Bu Vita Cantiikkk, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas ilmu, arahan, dan motivasi yang telah Ibu berikan. Semoga kebaikan Ibu selalu dibalas dengan keberkahan. Dan semoga Anaknya makin Ganteng dan dapat menantu yang cantik juga Aamiin. Lopyuu Bu Vita ♥",
  },
  {
    id: 5,
    name: "Pak Wahyu",
    photo: `${import.meta.env.BASE_URL}members/PakWahyu.png`  ,
    message:
      "Assalamu'alaikum Pak Wahyu Baiikkk, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas bimbingan dan pengalaman berharga yang telah diberikan selama saya melaksanakan magang. Semoga Pak Wahyu selalu diberikan kesehatan dan keberkahan dalam setiap langkahnya yaa. Dan semoga makin akrab dengan anaknya yang.... (saya gatau pak cantik apa ganteng(hhee)) Aamiin. ",
  },
  {
    id: 6,
    name: "Pak Edo",
    photo: `${import.meta.env.BASE_URL}members/PakEdo.png`,
    message:
      "Assalamu'alaikum Pak Edo Ganteeng, Saya mau mengucapkan terima kasih yang sebesar-besarnya atas ilmu, arahan, serta kesempatan yang telah diberikan kepada saya untuk belajar dan berkembang selama masa magang. Semoga Pak Edo selalu diberikan kesehatan dan keberkahan dalam setiap langkahnya yaa. Dan semoga segera mendapat jodoh yang cantik, baik, pintar menabung (seperti saya) Aamiin. ",
  },
];

  const memories = [
    `${import.meta.env.BASE_URL}memories/foto1.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto2.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto3.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto4.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto5.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto6.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto7.jpeg`,
    `${import.meta.env.BASE_URL}memories/foto8.jpeg`,
  ];

  const goBackToMenu = () => {
    setPage("menu");
    setSelectedMember(null);
  };

  return (
  <>
    <audio
      ref={audioRef}
      loop
      src={`${import.meta.env.BASE_URL}music/background.mp3`}
    />

    {page !== "landing" && (
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white px-4 py-2 rounded-full shadow-lg text-sm font-medium text-[#9b7653]"
      >
        {isPlaying ? "🎵 Music ON" : "🔇 Music OFF"}
      </button>
    )}

    <main className="min-h-screen bg-[#f8f1e8] text-[#3f352c]">

      {page === "landing" && (
        <LandingPage
          onStart={() => {
            startMusic();
            setPage("menu");
          }}
        />
      )}

      {page === "menu" && (
        <MainMenu
          onOpenMemory={() => setPage("memory")}
          onOpenLetter={() => setPage("letter")}
          onOpenAbout={() => setPage("about")}
          onOpenMessage={() => setPage("message")}
        />
      )}

      {page === "memory" && (
        <MemoryCard memories={memories} onBack={goBackToMenu} />
      )}

      {page === "letter" && (
        <LetterCard
          members={members}
          onBack={goBackToMenu}
          onSelectMember={(member) => {
            setSelectedMember(member);
            setPage("letter-detail");
          }}
        />
      )}

      {page === "letter-detail" && selectedMember && (
        <LetterDetail
          member={selectedMember}
          onBack={() => setPage("letter")}
        />
      )}

      {page === "about" && (
        <AboutUs onBack={goBackToMenu} />
      )}

      {page === "message" && (
        <MessageBoard onBack={goBackToMenu} />
      )}

    </main>
  </>
);
}

export default App;