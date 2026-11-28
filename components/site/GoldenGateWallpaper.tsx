export function GoldenGateWallpaper() {
  return (
    <div aria-hidden="true" className="gg-wallpaper">
      {/* sun */}
      <div className="gg-sun" />
      {/* sun reflection on water */}
      <div className="gg-sunlane" />
      {/* bridge silhouette: two towers, deck, main + suspender cables */}
      <svg
        className="gg-bridge"
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
      >
        <g
          fill="none"
          stroke="rgba(8,6,16,0.92)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* deck */}
          <rect x="0" y="238" width="1440" height="14" fill="rgba(8,6,16,0.92)" stroke="none" />
          {/* towers */}
          <rect x="430" y="90" width="16" height="162" fill="rgba(8,6,16,0.92)" stroke="none" />
          <rect x="994" y="90" width="16" height="162" fill="rgba(8,6,16,0.92)" stroke="none" />
          <rect x="414" y="108" width="48" height="10" fill="rgba(8,6,16,0.92)" stroke="none" />
          <rect x="414" y="150" width="48" height="8" fill="rgba(8,6,16,0.92)" stroke="none" />
          <rect x="978" y="108" width="48" height="10" fill="rgba(8,6,16,0.92)" stroke="none" />
          <rect x="978" y="150" width="48" height="8" fill="rgba(8,6,16,0.92)" stroke="none" />
          {/* main cables */}
          <path d="M0 210 Q 220 168 438 100 Q 720 176 1002 100 Q 1220 168 1440 210" strokeWidth="5" />
          {/* suspenders */}
          <g strokeWidth="1.5" opacity="0.9">
            <path d="M500 118 L500 238" />
            <path d="M560 132 L560 238" />
            <path d="M620 142 L620 238" />
            <path d="M680 146 L680 238" />
            <path d="M760 146 L760 238" />
            <path d="M820 142 L820 238" />
            <path d="M880 132 L880 238" />
            <path d="M940 118 L940 238" />
          </g>
          {/* side spans */}
          <path d="M0 238 Q 220 200 438 100" strokeWidth="3" opacity="0.9" />
          <path d="M1002 100 Q 1220 200 1440 238" strokeWidth="3" opacity="0.9" />
        </g>
        {/* tiny tower lights */}
        <g fill="#ffb36b" opacity="0.9">
          <circle cx="438" cy="86" r="3" />
          <circle cx="1010" cy="86" r="3" />
        </g>
      </svg>
      {/* water shimmer + grain */}
      <div className="gg-water" />
      <div className="gg-fog" />
    </div>
  );
}
