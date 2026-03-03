import { createContext, useContext, useState, useEffect } from "react";

const CourseContext = createContext(null);

const STORAGE_KEY = "lms_courses_v2";
const ENROLLED_KEY = "lms_enrolled_v2";

function load(key) {
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

export function CourseProvider({ children }) {
    const [courses, setCourses] = useState(() => load(STORAGE_KEY));
    const [enrolledIds, setEnrolledIds] = useState(() => load(ENROLLED_KEY));

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    }, [courses]);

    useEffect(() => {
        localStorage.setItem(ENROLLED_KEY, JSON.stringify(enrolledIds));
    }, [enrolledIds]);

    const addCourse = (course) => {
        setCourses((prev) => [
            ...prev,
            {
                ...course,
                id: Date.now(),
                students: 0,
                image: course.image || null,
                price: course.price ?? 0,
                whatYoullLearn: course.whatYoullLearn || [],
            },
        ]);
    };

    const updateCourse = (id, updates) => {
        setCourses((prev) =>
            prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
        );
    };

    const deleteCourse = (id) => {
        setCourses((prev) => prev.filter((c) => c.id !== id));
        setEnrolledIds((prev) => prev.filter((eid) => eid !== id));
    };

    const enrollCourse = (id) => {
        setEnrolledIds((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
        // Bump student count on the course
        setCourses((prev) =>
            prev.map((c) => (c.id === id ? { ...c, students: (c.students || 0) + 1 } : c))
        );
    };

    const isEnrolled = (id) => enrolledIds.includes(id);

    return (
        <CourseContext.Provider value={{ courses, addCourse, updateCourse, deleteCourse, enrollCourse, isEnrolled, enrolledIds }}>
            {children}
        </CourseContext.Provider>
    );
}

export function useCourses() {
    return useContext(CourseContext);
}
