import { Trash2, Edit3, Heart, Calendar, Tag as TagIcon } from 'lucide-react';

const NoteCard = ({ note, onEdit, onDelete, onToggleFavorite }) => {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="glass-card bg-white p-6 rounded-2xl group border border-transparent hover:border-indigo-100 transition-all hover:shadow-xl animate-fade-in relative overflow-hidden">
            {/* Favorite badge */}
            {note.isFavorite && (
                <div className="absolute top-0 right-0 p-2">
                    <Heart size={16} className="fill-red-500 text-red-500" />
                </div>
            )}

            <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {note.title}
                </h3>
            </div>

            <p className="text-slate-600 text-sm mb-6 line-clamp-4 leading-relaxed whitespace-pre-wrap">
                {note.content}
            </p>

            <div className="flex flex-wrap mb-4">
                {note.tags.map((tag, i) => (
                    <span key={i} className="tag text-[10px] uppercase tracking-wider">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                    <Calendar size={14} />
                    {formatDate(note.createdAt)}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button
                        onClick={() => onToggleFavorite(note)}
                        className={`p-2 rounded-lg transition-colors ${note.isFavorite ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
                            }`}
                        title={note.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        <Heart size={18} className={note.isFavorite ? 'fill-current' : ''} />
                    </button>
                    <button
                        onClick={() => onEdit(note)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Edit"
                    >
                        <Edit3 size={18} />
                    </button>
                    <button
                        onClick={() => onDelete(note._id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteCard;
