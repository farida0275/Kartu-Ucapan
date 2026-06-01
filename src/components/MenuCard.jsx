function MenuCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white/80 rounded-2xl p-5 shadow-md border border-[#eadfD2] text-left flex items-center gap-4 hover:shadow-lg hover:-translate-y-1 transition"
    >
      <div className="w-12 h-12 rounded-xl bg-[#efe2d1] flex items-center justify-center text-2xl">
        {icon}
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-[#3f352c]">{title}</h3>
        <p className="text-xs text-[#7a6b5f] mt-1">{description}</p>
      </div>

      <span className="text-[#b28b67] text-xl">›</span>
    </button>
  );
}

export default MenuCard;