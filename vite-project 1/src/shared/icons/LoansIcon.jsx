// איקון עבור feature הלוואות
const LoansIcon = ({ size = 24, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.8 10.9C9.53 10.31 8.8 9.7 8.8 8.75C8.8 7.66 9.81 6.9 11.5 6.9C13.28 6.9 13.94 7.75 14 9H16.21C16.14 7.28 15.09 5.7 13 5.19V3H10V5.16C8.06 5.58 6.5 6.84 6.5 8.77C6.5 10.65 8.2 11.9 11.2 12.58C13.85 13.16 14.2 14.21 14.2 15.02C14.2 16.08 13.33 16.85 11.5 16.85C9.45 16.85 8.72 15.89 8.5 14H6.32C6.57 16.19 8.23 17.42 10 17.83V20H13V17.85C14.95 17.5 16.5 16.35 16.5 14.4C16.5 12.46 14.8 11.22 11.8 10.9Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default LoansIcon;

