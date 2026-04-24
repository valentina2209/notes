import React, { useState, useEffect } from 'react';
import type { Note } from './types/note';
import NoteItem from './components/NoteItem/NoteItem';
import NoteForm from './components/NoteForm/NoteForm';
import Modal from './components/Modal/Modal';
import { useTelegram } from './hooks/useTelegram'; 
import styles from './App.module.css';


const App: React.FC = () => {
  const { tg, user } = useTelegram();
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    tg.ready();
    tg.expand();
  }, [tg]);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setIsFormOpen(false);
    tg.HapticFeedback.notificationOccurred('success');
  };

  const deleteNote = (id: string) => {
  
  setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  
  tg.HapticFeedback.impactOccurred('light');
};

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Нотатки</h1>
          {user && (
            <span className={styles.username}>
              Привіт, {user.first_name}!
            </span>
          )}
        </div>
        <button
          className={styles.addButton}
          onClick={() => setIsFormOpen(true)}
        >
          +
        </button>
      </header>
      
      <div className={styles.list}>
        {notes.map(note => (
          <NoteItem
            key={note.id}
            note={note}
            onDelete={deleteNote}
          />
        ))}
      </div>

      {isFormOpen && (
        <Modal onClose={() => setIsFormOpen(false)}>
          <NoteForm
            onSave={addNote}
            onCancel={() => setIsFormOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
};

export default App;