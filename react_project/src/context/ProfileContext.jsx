import { createContext, useContext, useState, useEffect } from "react";

const ProfileContext = createContext(null);

const PROFILE_KEY = "lms_profile_v1";

const DEFAULT_PROFILES = {
    teacher: {
        name: "John Doe",
        email: "john.doe@lms.com",
        bio: "Instructor · Web Development",
        phone: "",
        avatar: null,
    },
    student: {
        name: "Student Name",
        email: "student@lms.com",
        bio: "Student · Enrolled",
        phone: "",
        avatar: null,
    },
};

function loadProfiles() {
    try {
        const stored = localStorage.getItem(PROFILE_KEY);
        return stored ? JSON.parse(stored) : { ...DEFAULT_PROFILES };
    } catch {
        return { ...DEFAULT_PROFILES };
    }
}

export function ProfileProvider({ children }) {
    const [profiles, setProfiles] = useState(loadProfiles);

    useEffect(() => {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
    }, [profiles]);

    const getProfile = (role) => profiles[role] || DEFAULT_PROFILES[role];

    const updateProfile = (role, updates) => {
        setProfiles((prev) => ({
            ...prev,
            [role]: { ...prev[role], ...updates },
        }));
    };

    const getInitials = (role) => {
        const profile = getProfile(role);
        if (!profile.name || !profile.name.trim()) return "??";
        const parts = profile.name.trim().split(/\s+/);
        if (parts.length >= 2) {
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        }
        return parts[0].substring(0, 2).toUpperCase();
    };

    return (
        <ProfileContext.Provider value={{ getProfile, updateProfile, getInitials }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    return useContext(ProfileContext);
}
