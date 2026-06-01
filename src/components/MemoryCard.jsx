import { FaCamera } from "react-icons/fa";

function MemoryCard({ memories, onBack }) {
  const leftPhotos = memories.slice(0, 4);
  const rightPhotos = memories.slice(4, 8);

  const placeholder = <FaCamera className="w-32 h-32 text-[#b28b67]" />;

  return (
    <section className="min-h-screen px-5 py-8 bg-soft overflow-hidden">
      <div className="max-w-sm mx-auto">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center mb-5"
        >
          ‹
        </button>

        <div className="text-center mb-6">
          <h2 className="text-xl font-bold tracking-wide">MEMORY CARD</h2>
          <div className="flex items-center justify-center gap-3 my-3">
            <span className="w-10 h-px bg-[#b99b7b]" />
            <span className="text-[#b99b7b]">♥</span>
            <span className="w-10 h-px bg-[#b99b7b]" />
          </div>
          <p className="text-sm text-[#6b5d51]">
            Kenangan selama kegiatan magang bersama Bappeda Litbang Ngawi.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 h-[470px] overflow-hidden">
          <div className="space-y-4 animate-slide-down">
            {[...leftPhotos, ...leftPhotos].map((photo, index) => (
              <PhotoBox key={`left-${index}`} photo={photo} placeholder={placeholder} />
            ))}
          </div>

          <div className="space-y-4 animate-slide-up">
            {[...rightPhotos, ...rightPhotos].map((photo, index) => (
              <PhotoBox key={`right-${index}`} photo={photo} placeholder={placeholder} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoBox({ photo, placeholder }) {
  return (
    <div className="bg-white p-2 rounded-md shadow-md rotate-[-1deg] flex items-center justify-center">
      {photo ? (
        <img
          src={photo}
          alt="Memory"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "";
          }}
          className="w-full h-32 object-cover rounded-sm"
        />
      ) : (
        placeholder
      )}
    </div>
  );
}

export default MemoryCard;