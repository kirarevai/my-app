export default function Card({ title, text }) {
  return (
    <div className="p-4 border rounded-lg shadow-md mb-4">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p>{text}</p>
    </div>
  );
}