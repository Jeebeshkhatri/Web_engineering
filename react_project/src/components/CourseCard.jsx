import { useNavigate } from "react-router-dom";
import { BookOpen, User, GraduationCap, Pencil, Trash2, DollarSign, CheckCircle } from "lucide-react";
import { useCourses } from "../context/CourseContext";

export default function CourseCard({ id, title, teacher, students, description, image, price, onEdit, onDelete }) {
    const navigate = useNavigate();
    const { isEnrolled } = useCourses();
    const enrolled = isEnrolled(id);

    const priceLabel = !price || price === 0
        ? <span className="text-emerald-600 font-semibold text-xs">Free</span>
        : <span className="text-blue-600 font-semibold text-xs">${Number(price).toFixed(2)}</span>;

    return (
        <div
            onClick={() => navigate(`/course/${id}`)}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col group cursor-pointer"
        >
            {/* Banner / image */}
            <div className="h-32 bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden relative shrink-0">
                {image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <BookOpen className="w-10 h-10 text-white opacity-70" />
                )}

                {/* Enrolled badge */}
                {enrolled && (
                    <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle size={10} /> Enrolled
                    </div>
                )}

                {/* Edit/Delete overlay — only for teacher cards */}
                {(onEdit || onDelete) && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        {onEdit && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onEdit(); }}
                                className="bg-white text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition shadow"
                                title="Edit course"
                            >
                                <Pencil size={16} />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                                className="bg-white text-red-500 p-2 rounded-lg hover:bg-red-50 transition shadow"
                                title="Delete course"
                            >
                                <Trash2 size={16} />
                            </button>
                        )}
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-1">
                <h3 className="text-base font-bold text-slate-800 mb-1 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {title}
                </h3>
                {description && (
                    <p className="text-xs text-slate-500 mb-3 line-clamp-2">{description}</p>
                )}

                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <User size={13} />
                        <span className="truncate max-w-[90px]">{teacher}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                            <GraduationCap size={12} />
                            <span>{students}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                            <DollarSign size={11} className="text-slate-300" />
                            {priceLabel}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
