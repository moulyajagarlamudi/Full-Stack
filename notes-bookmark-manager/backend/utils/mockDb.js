// Simple in-memory database for use when MongoDB is not available
// This allows the app to work "out of the box" for testing

const mockData = {
    users: [],
    notes: [],
    bookmarks: []
};

const generateId = () => Math.random().toString(36).substring(2, 11);

const mockDb = {
    users: {
        find: async (query) => {
            if (query.email) return mockData.users.find(u => u.email === query.email);
            if (query._id) return mockData.users.find(u => u._id === query._id.toString());
            return mockData.users;
        },
        findOne: async (query) => {
            return mockData.users.find(u => {
                for (let key in query) {
                    if (u[key] !== query[key]) return false;
                }
                return true;
            });
        },
        create: async (data) => {
            const user = { ...data, _id: generateId(), createdAt: new Date() };
            mockData.users.push(user);
            return user;
        }
    },
    notes: {
        find: async (query) => {
            let results = mockData.notes.filter(n => n.userId === query.userId);
            if (query.$text) {
                const search = query.$text.$search.toLowerCase();
                results = results.filter(n => n.title.toLowerCase().includes(search) || n.content.toLowerCase().includes(search));
            }
            if (query.tags) {
                results = results.filter(n => query.tags.$in.some(t => n.tags.includes(t)));
            }
            if (query.isFavorite) {
                results = results.filter(n => n.isFavorite === true);
            }
            return results.sort((a, b) => b.createdAt - a.createdAt);
        },
        findOne: async (query) => {
            return mockData.notes.find(n => n._id === query._id && n.userId === query.userId);
        },
        create: async (data) => {
            const note = { ...data, _id: generateId(), createdAt: new Date() };
            mockData.notes.push(note);
            return note;
        },
        findOneAndUpdate: async (query, update) => {
            const index = mockData.notes.findIndex(n => n._id === query._id && n.userId === query.userId);
            if (index === -1) return null;
            mockData.notes[index] = { ...mockData.notes[index], ...update, updatedAt: new Date() };
            return mockData.notes[index];
        },
        findOneAndDelete: async (query) => {
            const index = mockData.notes.findIndex(n => n._id === query._id && n.userId === query.userId);
            if (index === -1) return null;
            const deleted = mockData.notes[index];
            mockData.notes.splice(index, 1);
            return deleted;
        }
    },
    bookmarks: {
        find: async (query) => {
            let results = mockData.bookmarks.filter(b => b.userId === query.userId);
            if (query.$text) {
                const search = query.$text.$search.toLowerCase();
                results = results.filter(b => b.title.toLowerCase().includes(search) || b.description.toLowerCase().includes(search));
            }
            if (query.tags) {
                results = results.filter(b => query.tags.$in.some(t => b.tags.includes(t)));
            }
            if (query.isFavorite) {
                results = results.filter(b => b.isFavorite === true);
            }
            return results.sort((a, b) => b.createdAt - a.createdAt);
        },
        findOne: async (query) => {
            return mockData.bookmarks.find(b => b._id === query._id && b.userId === query.userId);
        },
        create: async (data) => {
            const bookmark = { ...data, _id: generateId(), createdAt: new Date() };
            mockData.bookmarks.push(bookmark);
            return bookmark;
        },
        findOneAndUpdate: async (query, update) => {
            const index = mockData.bookmarks.findIndex(b => b._id === query._id && b.userId === query.userId);
            if (index === -1) return null;
            mockData.bookmarks[index] = { ...mockData.bookmarks[index], ...update, updatedAt: new Date() };
            return mockData.bookmarks[index];
        },
        findOneAndDelete: async (query) => {
            const index = mockData.bookmarks.findIndex(b => b._id === query._id && b.userId === query.userId);
            if (index === -1) return null;
            const deleted = mockData.bookmarks[index];
            mockData.bookmarks.splice(index, 1);
            return deleted;
        }
    }
};

module.exports = mockDb;
