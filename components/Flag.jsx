export default function Flag({ big = false }) {
  const w = big ? 52 : 26;
  return (
    <svg viewBox="0 0 30 20" width={w} height={Math.round(w * 2 / 3)} aria-hidden="true">
      <rect width="30" height="20" rx="2" fill="#fff" stroke="#D5DBE5" />
      <circle cx="15" cy="10" r="5.2" fill="#BC002D" />
    </svg>
  );
}
