import Sidebar from "../components/sidebar";
import Card from "../components/card";

export default function Uploads() {
  const uploadedFiles = [
    { title: "React Assignment 1", type: "Assignment", date: "2026-01-30" },
    { title: "Python Lab Report", type: "Lab", date: "2026-01-28" },
    { title: "DS Homework", type: "Homework", date: "2026-01-27" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="teacher" /> {/* 🔥 Important */}

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Manage Uploads</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {uploadedFiles.map((file, idx) => (
            <Card
              key={idx}
              title={file.title}
              description={`${file.type} • Uploaded on: ${file.date}`}
              className="bg-white text-gray-900 shadow-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
