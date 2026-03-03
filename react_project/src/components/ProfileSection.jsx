import { useState } from "react";
import { useProfile } from "../context/ProfileContext";
import { User, Mail, Phone, FileText, Pencil, Save, X, CheckCircle, Camera } from "lucide-react";

const THEME = {
    teacher: {
        gradient: "from-blue-600 to-blue-500",
        avatarBg: "bg-blue-100",
        avatarText: "text-blue-600",
        btnBg: "bg-blue-600 hover:bg-blue-700 shadow-blue-200",
        statText: "text-blue-600",
    },
    student: {
        gradient: "from-indigo-600 to-indigo-500",
        avatarBg: "bg-indigo-100",
        avatarText: "text-indigo-600",
        btnBg: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200",
        statText: "text-indigo-600",
    },
};

export default function ProfileSection({ role, extraStats = [], editable = false }) {
    const { getProfile, updateProfile, getInitials } = useProfile();
    const profile = getProfile(role);
    const initials = getInitials(role);
    const theme = THEME[role] || THEME.student;

    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ ...profile });
    const [saved, setSaved] = useState(false);

    const handleEdit = () => {
        setForm({ ...profile });
        setEditing(true);
        setSaved(false);
    };

    const handleCancel = () => {
        setForm({ ...profile });
        setEditing(false);
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        updateProfile(role, { ...form });
        setEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setForm((prev) => ({ ...prev, avatar: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="max-w-2xl">
            {/* Success Toast */}
            {saved && (
                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-medium mb-6">
                    <CheckCircle size={18} />
                    Profile updated successfully!
                </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Profile Header with gradient */}
                <div className={`bg-gradient-to-r ${theme.gradient} px-8 pt-8 pb-16 relative`}>
                    <div className="flex items-center justify-between">
                        <h2 className="text-white text-xl font-bold">My Profile</h2>
                        {editable && !editing && (
                            <button
                                onClick={handleEdit}
                                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all active:scale-95 backdrop-blur-sm"
                            >
                                <Pencil size={14} />
                                Edit Profile
                            </button>
                        )}
                    </div>
                </div>

                {/* Avatar overlapping the header */}
                <div className="px-8 -mt-12 relative z-10">
                    <div className="flex items-end gap-5">
                        <div className="relative group">
                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt="Avatar"
                                    className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                                />
                            ) : (
                                <div className={`w-24 h-24 rounded-2xl ${theme.avatarBg} flex items-center justify-center ${theme.avatarText} text-3xl font-bold border-4 border-white shadow-lg`}>
                                    {initials}
                                </div>
                            )}
                            {editing && (
                                <label className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Camera size={24} className="text-white" />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>
                        {!editing && (
                            <div className="pb-2">
                                <h3 className="text-xl font-bold text-slate-800">{profile.name}</h3>
                                <p className="text-sm text-slate-500">{profile.bio || (role === "teacher" ? "Teacher" : "Student")}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="px-8 py-6">
                    {editing ? (
                        /* ─── Edit Mode ─── */
                        <form onSubmit={handleSave} className="space-y-5 mt-2">
                            {/* Name */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                                    <User size={14} className="text-slate-400" />
                                    Full Name <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="Enter your full name"
                                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                                    <Mail size={14} className="text-slate-400" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                                    <Phone size={14} className="text-slate-400" />
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>

                            {/* Bio */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1.5">
                                    <FileText size={14} className="text-slate-400" />
                                    Bio
                                </label>
                                <textarea
                                    value={form.bio}
                                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                                    placeholder={role === "teacher" ? "Tell students about yourself..." : "Tell us about yourself..."}
                                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none h-24"
                                />
                            </div>

                            {/* Avatar preview if newly uploaded */}
                            {form.avatar && form.avatar !== profile.avatar && (
                                <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
                                    <img src={form.avatar} alt="New avatar" className="w-10 h-10 rounded-lg object-cover" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-slate-700">New avatar selected</p>
                                        <p className="text-xs text-slate-400">Will be saved when you click Save</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setForm({ ...form, avatar: profile.avatar })}
                                        className="text-slate-400 hover:text-red-500 transition"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    type="submit"
                                    className={`flex-1 ${theme.btnBg} text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md`}
                                >
                                    <Save size={16} />
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-300 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 active:scale-95 transition-all"
                                >
                                    <X size={16} />
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        /* ─── View Mode ─── */
                        <div className="space-y-4 mt-2">
                            {/* Info rows */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InfoItem icon={<Mail size={16} />} label="Email" value={profile.email || "—"} />
                                <InfoItem icon={<Phone size={16} />} label="Phone" value={profile.phone || "Not set"} />
                            </div>

                            {profile.bio && (
                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Bio</p>
                                    <p className="text-sm text-slate-600 leading-relaxed">{profile.bio}</p>
                                </div>
                            )}

                            {/* Stats */}
                            {extraStats.length > 0 && (
                                <div className="border-t border-slate-100 pt-4 mt-4">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Statistics</p>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {extraStats.map((stat) => (
                                            <div key={stat.label} className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-center">
                                                <p className={`text-2xl font-extrabold ${theme.statText}`}>{stat.value}</p>
                                                <p className="text-xs text-slate-500 font-medium mt-1">{stat.label}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function InfoItem({ icon, label, value }) {
    return (
        <div className="flex items-start gap-3 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
            <span className="text-slate-400 mt-0.5">{icon}</span>
            <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
                <p className="text-sm text-slate-700 font-medium mt-0.5">{value}</p>
            </div>
        </div>
    );
}
