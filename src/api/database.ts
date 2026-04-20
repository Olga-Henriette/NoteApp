import * as SQLite from 'expo-sqlite';
import { Note } from '../features/notes/types';

const db = SQLite.openDatabaseSync('notes.db');

export const setupDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      lastModified INTEGER NOT NULL,
      category TEXT
    );
  `);
};

export const databaseApi = {
  insertNote: (note: Note) => {
    const statement = db.prepareSync(
      'INSERT INTO notes (id, title, content, createdAt, lastModified) VALUES ($id, $title, $content, $createdAt, $lastModified)'
    );
    try {
      statement.executeSync({
        $id: note.id,
        $title: note.title,
        $content: note.content,
        $createdAt: note.createdAt,
        $lastModified: note.lastModified,
      });
    } finally {
      statement.finalizeSync();
    }
  },

  getAllNotes: (): Note[] => {
    return db.getAllSync<Note>('SELECT * FROM notes ORDER BY createdAt DESC');
  },

  deleteNote: (id: string) => {
    db.runSync('DELETE FROM notes WHERE id = ?', [id]);
  },

  getNoteById: (id: string): Note | undefined => {
    return db.getFirstSync<Note>('SELECT * FROM notes WHERE id = ?', [id]) ?? undefined;
  },

  updateNote: (id: string, title: string, content: string) => {
    db.runSync(
      'UPDATE notes SET title = ?, content = ?, lastModified = ? WHERE id = ?',
      [title, content, Date.now(), id]
    );
  },

  searchNotes: (query: string): Note[] => {
    return db.getAllSync<Note>(
      'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY createdAt DESC',
      [`%${query}%`, `%${query}%`]
    );
  },
};