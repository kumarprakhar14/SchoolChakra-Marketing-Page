/**
 * Brand wordmark rendered in Montserrat SemiBold (600) with the exact
 * SchoolChakra brand colors (#001A65 and #0066D6). Size inherits from parent
 * or can be customized per usage via `className`.
 */
export function Wordmark({ className = '' }) {
  const displayClass = /\bhidden\b/.test(className) ? '' : 'inline-block';

  return (
    <span
      className={`${displayClass} whitespace-nowrap select-none font-wordmark font-semibold tracking-wordmark ${className}`.trim()}
    >
      <span className="text-wordmark-navy">SCHOOL</span>
      <span className="text-wordmark-blue">CHAKRA</span>
    </span>
  );
}

export default Wordmark;
