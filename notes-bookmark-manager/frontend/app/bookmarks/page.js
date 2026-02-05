'use client';

import { useState, useEffect, useCallback } from 'react';
import { bookmarksAPI } from '@/lib/api';
import BookmarkCard from '@/components/BookmarkCard';
import {
    Plus,
    Search,
    Filter,
    X,
    Loader2,
    Bookmark,
    Heart,
    Globe,
    Info
} from 'lucide-react';

export default function BookmarksPage() {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeTag, setActiveTag] = useState('');
    const [showFavorites, setShowFavorites] = useState(false);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentBookmark, setCurrentBookmark] = useState(null);
    const [formData, setFormData] = useState({
        url: '',
        title: '',
        description: '',
        tags: ''
    });
    const [isSaving, setIsSaving] = useState(false);

    const fetchBookmarks = useCallback(async () => {
        setLoading(true);
        try {
            const params = {};
            if (search) params.q = search;
            if (activeTag) params.tags = activeTag;
            if (showFavorites) params.favorites = 'true';

            const response = await bookmarksAPI.getAll(params);
            setBookmarks(response.data);
        } catch (error) {
            console.error('Failed to fetch bookmarks:', error);
        } finally {
            setLoading(false);
        }
    }, [search, activeTag, showFavorites]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchBookmarks();
        }, 300);
        return () => clearTimeout(timer);
    }, [fetchBookmarks]);

    const handleOpenModal = (bookmark = null) => {
        if (bookmark) {
            setCurrentBookmark(bookmark);
            setFormData({
                url: bookmark.url,
                title: bookmark.title,
                description: bookmark.description || '',
                tags: bookmark.tags.join(', ')
            });
        } else {
            setCurrentBookmark(null);
            setFormData({ url: '', title: '', description: '', tags: '' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentBookmark(null);
        setFormData({ url: '', title: '', description: '', tags: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const data = {
                ...formData,
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
            };

            if (currentBookmark) {
                await bookmarksAPI.update(currentBookmark._id, data);
            } else {
                await bookmarksAPI.create(data);
            }
            fetchBookmarks();
            handleCloseModal();
        } catch (error) {
            console.error('Failed to save bookmark:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this bookmark?')) {
            try {
                await bookmarksAPI.delete(id);
                fetchBookmarks();
            } catch (error) {
                console.error('Failed to delete bookmark:', error);
            }
        }
    };

    const handleToggleFavorite = async (bookmark) => {
        try {
            await bookmarksAPI.update(bookmark._id, { ...bookmark, isFavorite: !bookmark.isFavorite });
            fetchBookmarks();
        } catch (error) {
            console.error('Failed to toggle favorite:', error);
        }
    };

    // Get unique tags from all bookmarks
    const allTags = [...new Set(bookmarks.flatMap(b => b.tags))];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                            <Bookmark size={24} />
                        </div>
                        My Bookmarks
                    </h1>
                    <p className="text-slate-500 mt-1">Save and organize your favorite links</p>
                </div>

                <button
                    onClick={() => handleOpenModal()}
                    className="btn-primary flex items-center justify-center gap-2 px-6 py-3"
                >
                    <Plus size={20} />
                    Add Bookmark
                </button>
            </div>

            {/* Filters Bar */}
            <div className="glass-card bg-white p-4 rounded-2xl mb-8 flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search bookmarks..."
                        className="input-field pl-10 bg-slate-50 border-transparent transition-all focus:bg-white focus:border-indigo-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={() => setShowFavorites(!showFavorites)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${showFavorites
                                ? 'bg-red-50 text-red-600 border border-red-100 shadow-sm'
                                : 'bg-slate-50 text-slate-600 border border-transparent hover:bg-slate-100'
                            }`}
                    >
                        <Heart size={16} className={showFavorites ? 'fill-current' : ''} />
                        Favorites
                    </button>

                    <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

                    <div className="flex items-center gap-2">
                        <Filter size={16} className="text-slate-400" />
                        <select
                            className="bg-slate-50 text-slate-600 text-sm font-medium px-3 py-2 rounded-lg border-transparent outline-none cursor-pointer hover:bg-slate-100 transition-all"
                            value={activeTag}
                            onChange={(e) => setActiveTag(e.target.value)}
                        >
                            <option value="">All Tags</option>
                            {allTags.map(tag => (
                                <option key={tag} value={tag}>{tag}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Bookmarks Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-4">
                    <Loader2 size={40} className="animate-spin text-indigo-500" />
                    <p className="font-medium">Loading your bookmarks...</p>
                </div>
            ) : bookmarks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookmarks.map((bookmark) => (
                        <BookmarkCard
                            key={bookmark._id}
                            bookmark={bookmark}
                            onEdit={handleOpenModal}
                            onDelete={handleDelete}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-white/50 rounded-3xl border-2 border-dashed border-slate-200">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mx-auto mb-4">
                        <Bookmark size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">No bookmarks found</h3>
                    <p className="text-slate-500 mt-2 max-w-xs mx-auto">
                        Save interesting links from the web and organize them here.
                    </p>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-scale-up">
                        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-slate-800">
                                {currentBookmark ? 'Edit Bookmark' : 'Add Bookmark'}
                            </h2>
                            <button
                                onClick={handleCloseModal}
                                className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Website URL</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <Globe size={18} />
                                    </div>
                                    <input
                                        type="url"
                                        required
                                        className="input-field pl-10"
                                        placeholder="https://example.com"
                                        value={formData.url}
                                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">Title</label>
                                    {!currentBookmark && !formData.title && (
                                        <span className="text-[10px] text-indigo-500 flex items-center gap-1">
                                            <Info size={10} /> Auto-fetched if empty
                                        </span>
                                    )}
                                </div>
                                <input
                                    type="text"
                                    className="input-field font-bold"
                                    placeholder="Website Name"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Description (optional)</label>
                                <textarea
                                    className="input-field min-h-[100px] resize-none"
                                    placeholder="Briefly describe what this link is about..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Tags (comma separated)</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="reading, tech, dev"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="btn-secondary flex-1"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                                >
                                    {isSaving ? (
                                        <Loader2 size={20} className="animate-spin" />
                                    ) : (
                                        currentBookmark ? 'Update Bookmark' : 'Add Bookmark'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx>{`
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-up {
          animation: scaleUp 0.3s ease-out forwards;
        }
      `}</style>
        </div>
    );
}
