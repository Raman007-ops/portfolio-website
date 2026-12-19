function ArrowIcon({ open }) {
  return (
    <svg
      className={`arrow${open ? ' open' : ''}`}
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M3 13L13 3M13 3H8M13 3v5" strokeWidth="1.5" />
    </svg>
  );
}

export default ArrowIcon;
