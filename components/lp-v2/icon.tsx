/** Line icons from the V2 demo (24×24, stroked with currentColor). */
const paths = {
  phone:
    "M22 17v3a2 2 0 0 1-2.2 2A20 20 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7l.7 3A2 2 0 0 1 9 9l-1.3 1.2a16 16 0 0 0 6.1 6.1L15 15a2 2 0 0 1 2.3-.7l3 .7a2 2 0 0 1 1.7 2Z",
  globe: "M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2Z",
  shield: "M12 2Q7 5 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5Q17 5 12 2ZM8 12l3 3 5-6",
  law: "M12 3v18M6 21h12M3 7l18-2M5 7l-4 8h8L5 7Zm14-2-4 8h8l-4-8ZM1 15q4 6 8 0m6-2q4 6 8 0",
  money: "M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 5v14m3-11h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9",
  clock: "M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 2",
  car: "M3 16H2v-5l2-1 2-5h11l3 5 2 1v5h-2M8 16h8M4 10h16M8 16a2.1 2.1 0 1 0-4.2 0A2.1 2.1 0 1 0 8 16M20 16a2.1 2.1 0 1 0-4.2 0 2.1 2.1 0 1 0 4.2 0",
  truck: "M4 17H2V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2M8 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0M20 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0",
  job: "M3 16v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2m-12-5V4h6v7M2 16h20v4H2Z",
  fall: "M18 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0M20 13l-5-4-6 5-5-5-2 2m7 3 4 2-2 5m4-12-5-1-3-4",
  dog: "M8 5Q12 3 16 5L19 3q4 2 3 9l-3-1v3a7 7 0 0 1-14 0v-3l-3 1Q1 5 5 3l3 2-3 6m11-6 3 6M9 12v.5m6-.5v.5M11 16h2l-1 1Z",
  care: "M4 4H2v5a6 6 0 0 0 12 0V4h-2M8 15a6 6 0 0 0 12 0v-2m2-2a2 2 0 1 0-4 0 2 2 0 1 0 4 0",
  other: "M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M9 9a3 3 0 1 1 4 3q-1 1-1 2m0 3v.2",
  plus: "M5 12h14M12 5v14",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
