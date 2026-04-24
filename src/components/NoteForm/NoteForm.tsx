import React, { useState } from 'react';
import styles from './NoteForm.module.css';

interface NoteFormProps {
  onSave: (title: string, content: string) => void;
  onCancel: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      onSave(title, content);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />
      <textarea
        className={styles.textarea}
        placeholder="Текст нотатки..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Скасувати
        </button>
        <button type="submit" className={styles.saveBtn}>
          Зберегти
        </button>
      </div>
    </form>
  );
};

export default NoteForm;