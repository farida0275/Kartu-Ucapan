import { useState } from "react";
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

 const members = [
  {
    id: 1,
    name: "Bu Nurul",
    photo: "/members/BuNurul.png",
    message:
      "Terima kasih atas bimbingan, arahan, dan ilmu yang telah Ibu berikan selama kami melaksanakan magang. Semoga Ibu selalu diberikan kesehatan dan keberkahan dalam setiap langkah.",
  },
  {
    id: 2,
    name: "Bu Lilik",
    photo: "/members/BuLilik.png",
    message:
      "Terima kasih atas perhatian, dukungan, dan pengalaman berharga yang telah diberikan kepada kami selama masa magang.",
  },
  {
    id: 3,
    name: "Bu Mimin",
    photo: "/members/BuMimin.png",
    message:
      "Terima kasih atas kesempatan belajar dan pengalaman yang sangat berarti bagi kami selama berada di Bappeda Litbang Ngawi.",
  },
  {
    id: 4,
    name: "Bu Vita",
    photo: "/members/BuVita.png",
    message:
      "Terima kasih atas ilmu, arahan, dan motivasi yang telah diberikan. Semoga kebaikan Ibu selalu dibalas dengan keberkahan.",
  },
  {
    id: 5,
    name: "Pak Wahyu",
    photo: "/members/PakWahyu.png",
    message:
      "Terima kasih atas bimbingan dan pengalaman berharga yang telah diberikan selama kami melaksanakan kegiatan magang.",
  },
  {
    id: 6,
    name: "Pak Edo",
    photo: "/members/PakEdo.png",
    message:
      "Terima kasih atas ilmu, arahan, serta kesempatan yang telah diberikan kepada kami untuk belajar dan berkembang selama masa magang.",
  },
];

  const memories = [
    "/memories/foto1.jpeg",
    "/memories/foto2.jpeg",
    "/memories/foto3.jpeg",
    "/memories/foto4.jpeg",
    "/memories/foto5.jpeg",
    "/memories/foto6.jpeg",
    "/memories/foto7.jpeg",
    "/memories/foto8.jpeg",
  ];

  const goBackToMenu = () => {
    setPage("menu");
    setSelectedMember(null);
  };

  return (
    <main className="min-h-screen bg-[#f8f1e8] text-[#3f352c]">
      {page === "landing" && <LandingPage onStart={() => setPage("menu")} />}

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
        <LetterDetail member={selectedMember} onBack={() => setPage("letter")} />
      )}

      {page === "about" && <AboutUs onBack={goBackToMenu} />}

      {page === "message" && <MessageBoard onBack={goBackToMenu} />}
    </main>
  );
}

export default App;