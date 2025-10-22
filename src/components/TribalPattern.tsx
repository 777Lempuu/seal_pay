export const TribalPattern = ({ className = "" }: { className?: string }) => {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 20L110 40L130 35L120 55L140 60L125 75L145 85L125 95L140 110L120 115L130 135L110 130L100 150L90 130L70 135L80 115L60 110L75 95L55 85L75 75L60 60L80 55L70 35L90 40L100 20Z"
            fill="currentColor" opacity="0.1"/>
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="2" opacity="0.15" strokeDasharray="5 5"/>
      <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="2" opacity="0.15" strokeDasharray="3 3"/>
      <path d="M100 50L105 70L95 70L100 50Z" fill="currentColor" opacity="0.1"/>
      <path d="M100 150L105 130L95 130L100 150Z" fill="currentColor" opacity="0.1"/>
      <path d="M50 100L70 105L70 95L50 100Z" fill="currentColor" opacity="0.1"/>
      <path d="M150 100L130 105L130 95L150 100Z" fill="currentColor" opacity="0.1"/>
    </svg>
  );
};
