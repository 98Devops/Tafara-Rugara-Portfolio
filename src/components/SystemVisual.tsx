const scenes = [
  { steps: ['Voice note', 'AI router', 'CRM / knowledge'], first: 'wave' },
  { steps: ['Interface', 'App logic', 'PostgreSQL'], first: 'screen' },
  { steps: ['Git commit', 'Deploy', 'Cloud service'], first: 'git' },
];

function Symbol({ type, x, y }: { type: string; x: number; y: number }) {
  return (
    <g
      transform={'translate(' + x + ' ' + y + ')'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {type === 'wave' ? (
        <>
          {[8, 18, 30, 22, 12].map((h, i) => (
            <path key={i} d={'M' + (i * 7 - 14) + ' ' + -h / 2 + 'v' + h} />
          ))}
        </>
      ) : type === 'screen' ? (
        <>
          <rect x="-19" y="-14" width="38" height="27" rx="3" />
          <path d="M-19-6h38M-10 0h8M-10 6h18M-6 19h12M0 13v6" />
        </>
      ) : type === 'git' ? (
        <>
          <circle cx="-10" cy="-13" r="4" />
          <circle cx="-10" cy="15" r="4" />
          <circle cx="12" cy="-8" r="4" />
          <path d="M-10-9v20M12-4c0 16-22 4-22 15" />
        </>
      ) : type === 'data' ? (
        <>
          <ellipse cx="0" cy="-12" rx="19" ry="6" />
          <path d="M-19-12v25c0 8 38 8 38 0v-25M-19 0c0 8 38 8 38 0" />
        </>
      ) : (
        <>
          <rect x="-15" y="-15" width="30" height="30" rx="5" />
          <path d="M-7-22v7M0-22v7M7-22v7M-7 15v7M0 15v7M7 15v7M-22-7h7M-22 0h7M-22 7h7M15-7h7M15 0h7M15 7h7M-6-6h12v12H-6Z" />
        </>
      )}
    </g>
  );
}

export function SystemVisual({ active = 0 }: { active?: number }) {
  const { steps, first } = scenes[active];
  const symbols = [first, 'chip', active === 2 ? 'screen' : 'data'];
  return (
    <svg
      className="system-visual"
      viewBox="0 0 560 240"
      fill="none"
      role="img"
      aria-label={steps.join(', then ')}
    >
      <path d="M170 120h30M360 120h30" />
      {steps.map((step, index) => (
        <g key={step}>
          <rect x={10 + index * 190} y="45" width="160" height="150" rx="16" />
          <Symbol type={symbols[index]} x={90 + index * 190} y={102} />
          <text x={90 + index * 190} y="164" textAnchor="middle">
            {step}
          </text>
        </g>
      ))}
    </svg>
  );
}
