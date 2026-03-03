import { useState } from "react";
import Sidebar from "../components/sidebar";
import CourseCard from "../components/CourseCard";
import ProfileSection from "../components/ProfileSection";
import { useCourses } from "../context/CourseContext";
import { BookOpen } from "lucide-react";

export default function StudentDashboard() {
    const [active, setActive] = useState("Dashboard");
    const { courses, enrolledIds } = useCourses();

    const enrolledCourses = courses.filter((c) => enrolledIds.includes(c.id));

    return (
        <div className="min-h-screen flex bg-slate-50">
            <Sidebar active={active} setActive={setActive} role="student" />

            <div className="flex-1 p-8 overflow-auto">
                {/* Header */}
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <p className="text-sm text-slate-500 font-medium mb-1">Welcome back,</p>
                        <h1 className="text-3xl font-extrabold text-slate-800">{active}</h1>
                    </div>
                    <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-full">
                        Student
                    </span>
                </header>

                {/* ── Dashboard ── */}
                {active === "Dashboard" && (
                    <div className="space-y-8">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
                            <h2 className="text-2xl font-bold mb-1">Ready to learn something new?</h2>
                            <p className="opacity-80 text-sm">{courses.length} courses available to explore.</p>
                        </div>

                        <section>
                            <h2 className="text-lg font-bold text-slate-700 mb-4">All Available Courses</h2>
                            {courses.length === 0 ? (
                                <p className="text-slate-400">No courses available yet. Check back soon!</p>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {courses.map((course) => (
                                        <CourseCard key={course.id} {...course} />
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                )}

                {/* ── My Courses — only enrolled ── */}
                {active === "My Courses" && (
                    <div>
                        {enrolledCourses.length === 0 ? (
                            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                <p className="text-slate-500 font-medium mb-1">You haven't enrolled in any courses yet.</p>
                                <p className="text-slate-400 text-sm mb-4">Browse the Dashboard and click "Enroll Now" on any course.</p>
                                <button
                                    onClick={() => setActive("Dashboard")}
                                    className="text-blue-600 font-semibold hover:underline text-sm"
                                >
                                    Browse courses →
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {enrolledCourses.map((course) => (
                                    <CourseCard key={course.id} {...course} />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* ── Profile ── */}
                {active === "Profile" && (
                    <ProfileSection
                        role="student"
                        editable={true}
                        extraStats={[
                            { label: "Courses Enrolled", value: enrolledCourses.length },
                        ]}
                    />
                )}
            </div>
        </div>
    );
}

