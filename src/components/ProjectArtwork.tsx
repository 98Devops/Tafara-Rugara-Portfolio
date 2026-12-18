export function ProjectArtwork({
  id,
  category,
}: {
  id: string;
  category?: string;
}) {
  const isVoice = id.includes('voice') || id === 'synapse';
  const isFlow = category === 'automation';
  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 520 230" fill="none">
        {isVoice ? (
          <g stroke="currentColor">
            <circle cx="180" cy="115" r="72" opacity=".2" />
            <circle cx="180" cy="115" r="52" opacity=".3" />
            {[23, 45, 65, 85, 65, 45, 23].map((h, i) => (
              <path
                key={i}
                d={'M' + (144 + i * 12) + ' ' + (115 - h / 2) + 'v' + h}
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
            <path d="M265 115h45M310 115l45-50M310 115l45 50" opacity=".6" />
            {[
              [370, 65],
              [385, 115],
              [370, 165],
            ].map(([x, y]) => (
              <g key={y}>
                <circle
                  cx={x}
                  cy={y}
                  r="17"
                  fill="currentColor"
                  fillOpacity=".15"
                />
                <circle cx={x} cy={y} r="4" fill="currentColor" />
              </g>
            ))}
          </g>
        ) : isFlow ? (
          <g stroke="currentColor">
            <path d="M115 115h120M285 115h120" strokeDasharray="6 7" />
            {[105, 260, 415].map((x, i) => (
              <g key={x}>
                <rect
                  x={x - 48}
                  y="67"
                  width="96"
                  height="96"
                  rx="13"
                  fill="currentColor"
                  fillOpacity={i === 1 ? '.22' : '.06'}
                />
                <circle cx={x} cy="115" r="4" fill="currentColor" />
              </g>
            ))}
          </g>
        ) : category === 'website' ? (
          <g>
            <rect
              x="90"
              y="28"
              width="340"
              height="182"
              rx="7"
              stroke="currentColor"
            />
            <path d="M90 54h340" stroke="currentColor" />
            <circle cx="104" cy="41" r="3" fill="currentColor" />
            <path
              d="M113 80h133M113 99h103M113 122h115M113 151h55"
              stroke="currentColor"
              strokeWidth="7"
            />
            <path
              d="m313 83 69 32-27 64-68-32Z"
              fill="currentColor"
              fillOpacity=".3"
            />
            <circle cx="329" cy="131" r="35" stroke="currentColor" />
          </g>
        ) : (
          <g stroke="currentColor">
            {[60, 100, 140].map((y, i) => (
              <g key={y}>
                <path
                  d={'M180 ' + y + 'h175v42H180Z'}
                  fill="currentColor"
                  fillOpacity={'.' + (i + 1)}
                />
                <circle cx="199" cy={y + 21} r="3" fill="currentColor" />
                <path d={'M217 ' + (y + 21) + 'h100'} />
              </g>
            ))}
            <path d="M100 120h80M355 120h65" strokeDasharray="5 6" />
            <circle cx="100" cy="120" r="15" />
            <path d="m414 113 8 7-8 7" />
          </g>
        )}
      </svg>
    </div>
  );
}
