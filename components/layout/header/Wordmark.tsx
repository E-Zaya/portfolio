/** スマホのヘッダーの左上。Z の印と名前を、枠なしの 1 色で並べる */
export default function Wordmark() {
  return (
    <span className="wordmark" aria-hidden>
      <svg viewBox="9 13 36 38" fill="none">
        <path
          d="M12 48 L36 16 L18 16 L42 16 L18 48 L42 48"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Zaya
    </span>
  );
}
