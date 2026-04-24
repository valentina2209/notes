import React from 'react';
import type { Note } from '../../types/note';
import styles from './NoteItem.module.css';

interface NoteItemProps {
  note: Note;
  onDelete: (id: string) => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete }) => {
  return (
    <div className={styles.note}>
      <div className={styles.header}>
         <h3 className={styles.title}>{note.title}</h3>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(note.id)}
          aria-label='Видалити'
        >
         ×
        </button>
      </div>
      <p className={styles.content}>{note.content}</p>
      <span className={styles.date}>
        {new Date(note.createdAt).toLocaleDateString()}
      </span>
    </div>
  );
};

export default NoteItem;