export default function PopularArtists({ artists, onSelect }) {
  return (
    <div className="px-0.5 pb-1">
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="grid w-max grid-flow-col grid-rows-2 gap-x-1.5 gap-y-0.5">
          {artists.map((artist) => (
            <button
              key={artist.name}
              type="button"
              onClick={() => onSelect(artist.name)}
              className="group flex h-9 shrink-0 items-center rounded-full focus-visible:outline-none"
            >
              <span className="flex h-8 w-full items-center gap-1.5 rounded-full border border-[#A6AA94]/30 bg-[#2F341F] pr-3 pl-1.5 text-xs font-medium text-[#D8DCC4] transition-colors group-hover:border-[#E9EBDB]/25 group-hover:bg-[#3A3F2C] group-hover:text-[#E9EBDB] group-focus-visible:ring-2 group-focus-visible:ring-[#E9EBDB]/60">
                <img
                  src={artist.image}
                  alt=""
                  className="size-5 shrink-0 rounded-full object-cover"
                />
                {artist.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
