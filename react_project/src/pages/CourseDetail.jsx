import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCourses } from "../context/CourseContext";
import {
    ArrowLeft, BookOpen, User, GraduationCap, Clock, Calendar,
    Pencil, ToggleLeft, ToggleRight, CheckCircle, DollarSign,
    Save, X, Upload, Plus, Trash2, Check
} from "lucide-react";

export default function CourseDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { courses, updateCourse, enrollCourse, isEnrolled } = useCourses();

    const [editorMode, setEditorMode] = useState(false);
    // Track which section is being inline-edited: null | "title" | "description" | "price" | "image" | "learn"
    const [editingSection, setEditingSection] = useState(null);

    // Inline form values (per-section)
    const [inlineTitle, setInlineTitle] = useState("");
    const [inlineDesc, setInlineDesc] = useState("");
    const [inlinePrice, setInlinePrice] = useState(0);
    const [inlineLearn, setInlineLearn] = useState([]);
    const [inlineImage, setInlineImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const fileInputRef = useRef();

    const course = courses.find((c) => String(c.id) === String(id));

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-slate-700 mb-2">Course Not Found</h2>
                    <p className="text-slate-500 mb-6">This course doesn't exist or may have been removed.</p>
                    <button onClick={() => navigate(-1)} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const isOwner = course.teacher === "You";
    const editingActive = isOwner && editorMode;
    const learnItems = course.whatYoullLearn?.filter((s) => s.trim()) || [];
    const alreadyEnrolled = isEnrolled(course.id);

    const priceDisplay = !course.price || course.price === 0
        ? { label: "Free", sub: "Full lifetime access", color: "text-emerald-600" }
        : { label: `$${Number(course.price).toFixed(2)}`, sub: "One-time payment", color: "text-blue-600" };

    // ── Start editing a section ──
    const startEdit = (section) => {
        if (!editingActive) return;
        setEditingSection(section);
        switch (section) {
            case "title":
                setInlineTitle(course.title || "");
                break;
            case "description":
                setInlineDesc(course.description || "");
                break;
            case "price":
                setInlinePrice(course.price ?? 0);
                break;
            case "learn":
                setInlineLearn(course.whatYoullLearn?.length ? [...course.whatYoullLearn] : [""]);
                break;
            case "image":
                setInlineImage(course.image || null);
                setImagePreview(course.image || null);
                break;
        }
    };

    // ── Save a section ──
    const saveSection = (section) => {
        switch (section) {
            case "title":
                if (inlineTitle.trim()) updateCourse(course.id, { title: inlineTitle.trim() });
                break;
            case "description":
                updateCourse(course.id, { description: inlineDesc });
                break;
            case "price":
                updateCourse(course.id, { price: inlinePrice });
                break;
            case "learn":
                updateCourse(course.id, { whatYoullLearn: inlineLearn.filter((s) => s.trim()) });
                break;
            case "image":
                updateCourse(course.id, { image: inlineImage });
                break;
        }
        setEditingSection(null);
    };

    const cancelEdit = () => setEditingSection(null);

    // Image helpers
    const handleImageFile = (file) => {
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setImagePreview(e.target.result);
            setInlineImage(e.target.result);
        };
        reader.readAsDataURL(file);
    };

    // Learn item helpers
    const updateLearnItem = (i, val) => { const arr = [...inlineLearn]; arr[i] = val; setInlineLearn(arr); };
    const addLearnItem = () => setInlineLearn([...inlineLearn, ""]);
    const removeLearnItem = (i) => setInlineLearn(inlineLearn.filter((_, idx) => idx !== i));

    const handleEnroll = () => enrollCourse(course.id);

    // ── Inline edit button pair ──
    const InlineActions = ({ section }) => (
        <div className="flex items-center gap-1.5">
            <button
                onClick={(e) => { e.stopPropagation(); saveSection(section); }}
                className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition active:scale-95"
            >
                <Check size={13} /> Save
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); cancelEdit(); }}
                className="flex items-center gap-1 bg-slate-200 hover:bg-slate-300 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg transition active:scale-95"
            >
                <X size={13} /> Cancel
            </button>
        </div>
    );

    // ── Section edit pencil button ──
    const EditPencil = ({ section }) => {
        if (!editingActive || editingSection) return null;
        return (
            <button
                onClick={(e) => { e.stopPropagation(); startEdit(section); }}
                className="p-1.5 rounded-lg text-amber-500 hover:bg-amber-50 hover:text-amber-600 transition"
                title={`Edit ${section}`}
            >
                <Pencil size={15} />
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* ── Editor Mode Banner (owners only) ── */}
            {isOwner && (
                <div className={`sticky top-0 z-40 flex items-center justify-between px-6 py-2.5 text-sm font-medium transition-all duration-300 ${editorMode ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}>
                    <span>
                        {editorMode
                            ? "Editor Mode is ON — click the pencil icon on any section to edit it"
                            : "Viewing as student — enable Editor Mode to make changes"}
                    </span>
                    <button
                        onClick={() => { setEditorMode((v) => !v); setEditingSection(null); }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold transition-all ${editorMode ? "bg-blue-800 text-white hover:bg-blue-900" : "bg-slate-600 text-white hover:bg-slate-500"
                            }`}
                    >
                        {editorMode ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                        {editorMode ? "Editor Mode: ON" : "Editor Mode: OFF"}
                    </button>
                </div>
            )}

            {/* ── Hero ── */}
            <div className="relative bg-gradient-to-br from-blue-700 to-indigo-700 text-white">
                {course.image && (
                    <img src={course.image} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-20" />
                )}
                <div className="relative max-w-5xl mx-auto px-6 py-10">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition font-medium text-sm">
                        <ArrowLeft size={18} /> Back
                    </button>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Thumbnail */}
                        <div className="w-full md:w-64 shrink-0 rounded-2xl overflow-hidden shadow-2xl bg-white/10 border border-white/20 backdrop-blur-sm relative group">
                            {editingSection === "image" ? (
                                /* ── Image inline edit ── */
                                <div className="p-4 bg-white/10 backdrop-blur-sm">
                                    <div
                                        onClick={() => fileInputRef.current.click()}
                                        className="relative cursor-pointer rounded-xl border-2 border-dashed border-white/40 hover:border-white/70 transition overflow-hidden"
                                    >
                                        {imagePreview ? (
                                            <div className="relative">
                                                <img src={imagePreview} alt="Preview" className="w-full h-40 object-cover" />
                                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                                                    <p className="text-white text-sm font-medium flex items-center gap-2">
                                                        <Upload size={16} /> Change image
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="h-32 flex flex-col items-center justify-center gap-2 text-white/60">
                                                <Upload size={24} />
                                                <p className="text-sm">Click to upload</p>
                                            </div>
                                        )}
                                    </div>
                                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                                        onChange={(e) => handleImageFile(e.target.files[0])} />
                                    {imagePreview && (
                                        <button type="button"
                                            onClick={() => { setImagePreview(null); setInlineImage(null); }}
                                            className="mt-2 text-xs text-red-300 hover:text-red-100 font-medium"
                                        >
                                            Remove image
                                        </button>
                                    )}
                                    <div className="mt-3">
                                        <InlineActions section="image" />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {course.image ? (
                                        <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                                    ) : (
                                        <div className="w-full h-48 flex flex-col items-center justify-center gap-2">
                                            <BookOpen className="w-12 h-12 text-white/60" />
                                        </div>
                                    )}
                                    {editingActive && !editingSection && (
                                        <button
                                            onClick={() => startEdit("image")}
                                            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/40 text-white hover:bg-black/60 transition backdrop-blur-sm"
                                            title="Edit image"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            {/* Title */}
                            <div className="flex items-start gap-2 mb-3">
                                {editingSection === "title" ? (
                                    <div className="flex-1 space-y-2">
                                        <input
                                            type="text"
                                            value={inlineTitle}
                                            onChange={(e) => setInlineTitle(e.target.value)}
                                            className="w-full text-2xl md:text-3xl font-extrabold bg-white/15 border border-white/30 rounded-xl px-4 py-2 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-amber-400 transition"
                                            autoFocus
                                        />
                                        <InlineActions section="title" />
                                    </div>
                                ) : (
                                    <>
                                        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight flex-1">{course.title}</h1>
                                        {editingActive && !editingSection && (
                                            <button
                                                onClick={() => startEdit("title")}
                                                className="mt-1 p-1.5 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition"
                                                title="Edit title"
                                            >
                                                <Pencil size={15} />
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>

                            {course.description && !editingSection && (
                                <p className="text-white/85 text-base mb-6 leading-relaxed">{course.description}</p>
                            )}

                            <div className="flex flex-wrap gap-3 text-sm">
                                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
                                    <User size={14} />
                                    <span>{isOwner ? "You (Instructor)" : course.teacher}</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
                                    <GraduationCap size={14} />
                                    <span>{course.students} students enrolled</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
                                    <DollarSign size={14} />
                                    <span>{priceDisplay.label}</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
                                    <Clock size={14} />
                                    <span>Self-paced</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Body ── */}
            <div className="max-w-5xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Main content */}
                    <div className="md:col-span-2 space-y-6">
                        {/* About */}
                        <section className={`bg-white rounded-2xl border shadow-sm p-6 ${editingActive && !editingSection ? "border-slate-200 hover:border-amber-300 transition" : "border-slate-200"}`}>
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-xl font-bold text-slate-800">About this Course</h2>
                                {editingSection === "description" ? (
                                    <InlineActions section="description" />
                                ) : (
                                    <EditPencil section="description" />
                                )}
                            </div>
                            {editingSection === "description" ? (
                                <textarea
                                    value={inlineDesc}
                                    onChange={(e) => setInlineDesc(e.target.value)}
                                    rows={5}
                                    autoFocus
                                    placeholder="Describe what this course is about..."
                                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition resize-none"
                                />
                            ) : (
                                <p className="text-slate-600 leading-relaxed">{course.description || "No description provided."}</p>
                            )}
                        </section>

                        {/* What You'll Learn */}
                        <section className={`bg-white rounded-2xl border shadow-sm p-6 ${editingActive && !editingSection ? "border-slate-200 hover:border-amber-300 transition" : "border-slate-200"}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-slate-800">What You'll Learn</h2>
                                {editingSection === "learn" ? (
                                    <InlineActions section="learn" />
                                ) : (
                                    <EditPencil section="learn" />
                                )}
                            </div>
                            {editingSection === "learn" ? (
                                <div className="space-y-2">
                                    {inlineLearn.map((item, index) => (
                                        <div key={index} className="flex items-center gap-2">
                                            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                                            <input
                                                type="text"
                                                value={item}
                                                onChange={(e) => updateLearnItem(index, e.target.value)}
                                                placeholder={`Learning outcome ${index + 1}`}
                                                autoFocus={index === inlineLearn.length - 1}
                                                className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeLearnItem(index)}
                                                className="text-slate-400 hover:text-red-500 transition p-1"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addLearnItem}
                                        className="mt-2 flex items-center gap-1.5 text-blue-600 text-sm font-medium hover:text-blue-700 transition"
                                    >
                                        <Plus size={16} />
                                        Add learning outcome
                                    </button>
                                </div>
                            ) : learnItems.length > 0 ? (
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {learnItems.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                                            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">✓</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-slate-400 text-sm">No learning outcomes added yet.</p>
                            )}
                        </section>
                    </div>

                    {/* Sidebar card */}
                    <div>
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-16">
                            {/* Price */}
                            <div className="text-center mb-5">
                                {editingSection === "price" ? (
                                    <div className="space-y-3">
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">$</span>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={inlinePrice}
                                                onChange={(e) => setInlinePrice(parseFloat(e.target.value) || 0)}
                                                autoFocus
                                                className="w-full border border-slate-300 rounded-xl pl-8 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition text-center"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-400">Set to 0 for a free course</p>
                                        <InlineActions section="price" />
                                    </div>
                                ) : (
                                    <div className="relative group">
                                        <p className={`text-3xl font-extrabold mb-1 ${priceDisplay.color}`}>{priceDisplay.label}</p>
                                        <p className="text-xs text-slate-500">{priceDisplay.sub}</p>
                                        {editingActive && !editingSection && (
                                            <button
                                                onClick={() => startEdit("price")}
                                                className="absolute -top-1 -right-1 p-1.5 rounded-lg text-amber-500 hover:bg-amber-50 hover:text-amber-600 transition opacity-0 group-hover:opacity-100"
                                                title="Edit price"
                                            >
                                                <Pencil size={14} />
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Action button */}
                            {alreadyEnrolled ? (
                                <div className="w-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                                    <CheckCircle size={18} /> You're Enrolled
                                </div>
                            ) : !isOwner ? (
                                <button
                                    onClick={handleEnroll}
                                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-100"
                                >
                                    {!course.price || course.price === 0 ? "Enroll for Free" : `Enroll — $${Number(course.price).toFixed(2)}`}
                                </button>
                            ) : null}

                            <div className="space-y-2.5 mt-5 text-sm text-slate-600">
                                <div className="flex items-center gap-2">
                                    <User size={15} className="text-slate-400" />
                                    <span>Instructor: <strong>{isOwner ? "You" : course.teacher}</strong></span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <GraduationCap size={15} className="text-slate-400" />
                                    <span><strong>{course.students}</strong> students enrolled</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={15} className="text-slate-400" />
                                    <span>Last updated recently</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={15} className="text-slate-400" />
                                    <span>Self-paced learning</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
