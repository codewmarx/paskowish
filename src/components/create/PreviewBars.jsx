// Decorative playback bars. Not a waveform and never interactive: real
// waveform data would require downloading the preview, which Apple forbids.
const BAR_HEIGHTS = [
  10, 18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 15, 23, 31, 17, 25, 11, 19, 27,
  14, 22, 29, 16, 24,
];

export default function PreviewBars({
  playing = false,
  progress = 1,
  count = 24,
  scale = 1,
  className = "",
}) {
  return (
    <div
      data-playing={playing}
      aria-hidden="true"
      className={`preview-eq flex items-center gap-[3px] ${className}`}
    >
      {Array.from({ length: count }, (_, index) => {
        const played = (index + 1) / count <= progress;
        return (
          <span
            key={index}
            className="preview-eq-bar block w-1 shrink-0 rounded-full bg-current"
            style={{
              height: `${BAR_HEIGHTS[index % BAR_HEIGHTS.length] * scale}px`,
              opacity: played ? 1 : 0.35,
              animationDelay: `${(index % 7) * 0.09}s`,
            }}
          />
        );
      })}
    </div>
  );
}
