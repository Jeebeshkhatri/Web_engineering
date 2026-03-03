export default function Card({ title, description, className = "" }) {
  return (
    <div className={`rounded-2xl p-6 shadow-md ${className}`}>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
}
