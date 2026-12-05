export default function Brand({ className = '' }) {
  return (
    <span className={`jellyjob-brand ${className}`}>
      <img className="jellyjob-brand-mark" src="/jellyjob-mark.svg" alt="" />
      <img className="jellyjob-brand-word" src="/jellyjob-wordmark.svg" alt="JellyJob" />
    </span>
  );
}
