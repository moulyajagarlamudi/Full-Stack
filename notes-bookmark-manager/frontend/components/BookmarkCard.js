import { Trash2, Edit3, Heart, ExternalLink, Tag as TagIcon, Globe } from 'lucide-react';

const BookmarkCard = ({ bookmark, onEdit, onDelete, onToggleFavorite }) => {
    const getDomain = (url) => {
        try {
            return new URL(url).hostname.replace('www.', '');
        } catch (e) {
            return url;
        }
    };

    return (
        <div className="glass-card bg-white p-6 rounded-2xl group border border-transparent hover:border-indigo-100 transition-all hover:shadow-xl animate-fade-in relative overflow-hidden">
            {/* Favorite badge */}
            {bookmark.isFavorite && (
                <div className="absolute top-0 right-0 p-2">
                    <Heart size={16} className="fill-red-500 text-red-500" />
                </div>
            )}

            <div className="flex gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <Globe size={24} />
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                        {bookmark.title}
                    </h3>
                    <p className="text-slate-400 text-xs truncate mt-0.5">
                        {getDomain(bookmark.url)}
                    </p>
                </div>
            </div>

            {bookmark.description && (
                <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {bookmark.description}
                </p>
            )}

            <div className="flex flex-wrap mb-4">
                {bookmark.tags.map((tag, i) => (
                    <span key={i} className="tag text-[10px] uppercase tracking-wider">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-indigo-600 text-xs font-semibold hover:underline"
                >
                    Visit Site <ExternalLink size={12} />
                </a>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button
                        onClick={() => onToggleFavorite(bookmark)}
                        className={`p-2 rounded-lg transition-colors ${bookmark.isFavorite ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
                            }`}
                        title={bookmark.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        <Heart size={18} className={bookmark.isFavorite ? 'fill-current' : ''} />
                    </button>
                    <button
                        onClick={() => onEdit(bookmark)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Edit"
                    >
                        <Edit3 size={18} />
                    </button>
                    <button
                        onClick={() => onDelete(bookmark._id)}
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

export default BookmarkCard;
