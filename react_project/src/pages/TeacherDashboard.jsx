import { useState } from "react";
import Sidebar from "../components/sidebar";
import CourseCard from "../components/CourseCard";
import EditCourseModal from "../components/EditCourseModal";
import ProfileSection from "../components/ProfileSection";
import { PlusCircle, CheckCircle } from "lucide-react";
import { useCourses } from "../context/CourseContext";

const EMPTY_FORM = { title: "", description: "", price: 0, image: null };

export default function TeacherDashboard() {
    const [active, setActive] = useState("Dashboard");
    const { courses, addCourse, updateCourse, deleteCourse } = useCourses();
    const [form, setForm] = useState(EMPTY_FORM);
    const [published, setPublished] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    const myCourses = courses.filter((c) => c.teacher === "You");

    const handlePublish = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        addCourse({ ...form, teacher: "You" });
        setForm(EMPTY_FORM);
        setPublished(true);
        setTimeout(() => setPublished(false), 3000);
    };

    const handleSaveEdit = (updates) => {
        updateCourse(editingCourse.id, updates);
        setEditingCourse(null);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this course?")) {
            deleteCourse(id);
        }
    };

    const totalStudents = myCourses.reduce((a, c) => a + (c.students || 0), 0);

    return (
        <div className="min-h-screen flex bg-slate-50">
            <Sidebar active={active} setActive={setActive} role="teacher" />

            {editingCourse && (
                <EditCourseModal
                    course={editingCourse}
                    onSave={handleSaveEdit}
                    onClose={() => setEditingCourse(null)}
                />
            )}

            <div className="flex-1 p-8 overflow-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <p className="text-sm text-slate-500 font-medium mb-1">Welcome back,</p>
                        <h1 className="text-3xl font-extrabold text-slate-800">{active}</h1>
                    </div>
                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full">
                        Teacher
                    </span>
                </header>

                {/* ── Dashboard ── */}
                {active === "Dashboard" && (
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            {[
                                { label: "Total Students", value: totalStudents },
                                { label: "My Courses", value: myCourses.length },
                                { label: "Total Courses", value: courses.length },
                            ].map((stat) => (
                                <div key={stat.label} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                                    <p className="text-3xl font-extrabold text-blue-600 mt-2">{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <section>
                            <h2 className="text-lg font-bold text-slate-700 mb-4">Your Published Courses</h2>
                            {myCourses.length === 0 ? (
                                <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
                                    <p className="text-slate-400 mb-3">No courses published yet.</p>
                                    <button onClick={() => setActive("Add Course")} className="text-blue-600 font-semibold hover:underline">
                                        + Create your first course
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {myCourses.map((course) => (
                                        <CourseCard key={course.id} {...course}
                                            onEdit={() => setEditingCourse(course)}
                                            onDelete={() => handleDelete(course.id)}
                                        />
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                )}

                {/* ── My Courses (teacher's own) ── */}
                {active === "My Courses" && (
                    <div>
                        {myCourses.length === 0 ? (
                            <p className="text-slate-400">No courses yet. Go to "Add Course" to create one.</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {myCourses.map((course) => (
                                    <CourseCard key={course.id} {...course}
                                        onEdit={() => setEditingCourse(course)}
                                        onDelete={() => handleDelete(course.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── Add Course ── */}
                {active === "Add Course" && (
                    <div className="max-w-xl">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-1">Create a New Course</h2>
                            <p className="text-sm text-slate-500 mb-6">Fill in the details. Once published, students can view it immediately.</p>

                            <form onSubmit={handlePublish} className="space-y-5">
                                {/* Title */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        Course Title <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={form.title}
                                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                                        placeholder="e.g. Masterclass in React"
                                        className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                                    <textarea
                                        value={form.description}
                                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                                        placeholder="What will students learn in this course?"
                                        className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none h-28"
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        Price <span className="text-slate-400 font-normal text-xs">(set 0 for free)</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">$</span>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.price}
                                            onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                                            placeholder="0.00"
                                            className="w-full border border-slate-300 rounded-xl pl-8 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        />
                                    </div>
                                </div>

                                {published && (
                                    <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-medium">
                                        <CheckCircle size={18} />
                                        Course published! Students can now view it.
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-200"
                                >
                                    <PlusCircle size={18} />
                                    Publish Course
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* ── Manage Courses ── */}
                {active === "Manage Courses" && (
                    <div className="space-y-4">
                        <p className="text-sm text-slate-500">
                            {myCourses.length === 0
                                ? "You haven't published any courses yet."
                                : `${myCourses.length} course${myCourses.length !== 1 ? "s" : ""}. Hover a card to edit or delete.`}
                        </p>
                        {myCourses.length === 0 ? (
                            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
                                <p className="text-slate-400 mb-3">Nothing to manage yet.</p>
                                <button onClick={() => setActive("Add Course")} className="text-blue-600 font-semibold hover:underline">
                                    + Create your first course
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {myCourses.map((course) => (
                                    <CourseCard key={course.id} {...course}
                                        onEdit={() => setEditingCourse(course)}
                                        onDelete={() => handleDelete(course.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── Profile ── */}
                {active === "Profile" && (
                    <ProfileSection
                        role="teacher"
                        editable={true}
                        extraStats={[
                            { label: "Courses Published", value: myCourses.length },
                            { label: "Total Students", value: totalStudents },
                        ]}
                    />
                )}
            </div>
        </div>
    );
}
