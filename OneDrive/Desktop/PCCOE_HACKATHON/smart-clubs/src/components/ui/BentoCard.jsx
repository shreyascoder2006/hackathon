export default function BentoCard({ children, className = '', ...props }) {
  return (
    <div className={`bento-card ${className}`} {...props}>
      {children}
    </div>
  );
}
