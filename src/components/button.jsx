export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
    >
      {text}
    </button>
  );
}
