import { useState, useRef, useEffect } from "react";
import { X, Upload, Save, Plus, Trash2 } from "lucide-react";

export default function EditCourseModal({ course, onSave, onClose }) {
    const [form, setForm] = useState({
        title: course.title || "",
        description: course.description || "",
        image: course.image || null,
        price: course.price ?? 0,
        whatYoullLearn: course.whatYoullLearn?.length
            ? [...course.whatYoullLearn]
            : [""],
    });
    const [preview, setPreview] = useState(course.image || null);
    const [dragOver, setDragOver] = useState(false);
    const fileInputRef = useRef();

    // Close on Escape key
    useEffect(() => {
        const handler = (e) => { if (e.key === "Escape") onClose(); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onClose]);

    const handleImageFile = (file) => {
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            setPreview(e.target.result);
            setForm((f) => ({ ...f, image: e.target.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleImageFile(e.dataTransfer.files[0]);
    };

    // "What you'll learn" helpers
    const updateLearnItem = (index, value) => {
        const updated = [...form.whatYoullLearn];
        updated[index] = value;
        setForm((f) => ({ ...f, whatYoullLearn: updated }));
    };
    const addLearnItem = () =>
        setForm((f) => ({ ...f, whatYoullLearn: [...f.whatYoullLearn, ""] }));
    const removeLearnItem = (index) =>
        setForm((f) => ({
            ...f,
            whatYoullLearn: f.whatYoullLearn.filter((_, i) => i !== index),
        }));

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;
        // Strip empty learn items before saving
        onSave({
            ...form,
            whatYoullLearn: form.whatYoullLearn.filter((s) => s.trim()),
        });
    };

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
                    <h2 className="text-lg font-bold text-slate-800">Edit Course</h2>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Scrollable body */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
                    <div className="overflow-y-auto flex-1 p-6 space-y-6">

                        {/* ── Course Image ── */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Course Image <span className="text-slate-400 font-normal text-xs">(shown on card & detail page)</span>
                            </label>
                            <div
                                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                                onDragLeave={() => setDragOver(false)}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current.click()}
                                className={`relative cursor-pointer rounded-xl border-2 border-dashed transition overflow-hidden ${dragOver ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-blue-400 hover:bg-slate-50"
                                    }`}
                            >
                                {preview ? (
                                    <div className="relative">
                                        <img src={preview} alt="Preview" className="w-full h-40 object-cover" />
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                                            <p className="text-white text-sm font-medium flex items-center gap-2">
                                                <Upload size={16} /> Click to change image
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-32 flex flex-col items-center justify-center gap-2 text-slate-400">
                                        <Upload size={24} />
                                        <p className="text-sm">Drop image here, or <span className="text-blue-500 font-medium">browse</span></p>
                                        <p className="text-xs">PNG, JPG, WEBP supported</p>
                                    </div>
                                )}
                            </div>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                                onChange={(e) => handleImageFile(e.target.files[0])} />
                            {preview && (
                                <button type="button"
                                    onClick={() => { setPreview(null); setForm((f) => ({ ...f, image: null })); }}
                                    className="mt-2 text-xs text-red-400 hover:text-red-600 font-medium"
                                >
                                    Remove image
                                </button>
                            )}
                        </div>

                        {/* ── Title ── */}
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

                        {/* ── Description ── */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">
                                Description <span className="text-slate-400 font-normal text-xs">(shown in hero & "About" section)</span>
                            </label>
                            <textarea
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                rows={4}
                                placeholder="What is this course about?"
                                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                            />
                        </div>
                        {/* ── Price ── */}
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

                        {/* ── What You'll Learn ── */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                What You'll Learn <span className="text-slate-400 font-normal text-xs">(bullet points shown on detail page)</span>
                            </label>
                            <div className="space-y-2">
                                {form.whatYoullLearn.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold text-xs">✓</span>
                                        <input
                                            type="text"
                                            value={item}
                                            onChange={(e) => updateLearnItem(index, e.target.value)}
                                            placeholder={`Learning outcome ${index + 1}`}
                                            className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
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
                            </div>
                            <button
                                type="button"
                                onClick={addLearnItem}
                                className="mt-3 flex items-center gap-1.5 text-blue-600 text-sm font-medium hover:text-blue-700 transition"
                            >
                                <Plus size={16} />
                                Add learning outcome
                            </button>
                        </div>

                    </div>

                    {/* Footer actions — always visible */}
                    <div className="flex gap-3 px-6 py-4 border-t border-slate-100 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 border border-slate-300 text-slate-700 font-semibold py-2.5 rounded-xl hover:bg-slate-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-md shadow-blue-100"
                        >
                            <Save size={16} />
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
