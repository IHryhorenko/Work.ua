import { useEffect, useRef, useState } from 'react';

// Бічна панель редагування, виїжджає справа
export default function Drawer({ title, initial, onSave, onClose, onDelete, children }) {
  const [value, setValue] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const set = (name) => (next) => setValue((current) => ({ ...current, [name]: next }));

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave(value);
      onClose();
    } catch (err) {
      setError(err.message || 'Не вдалося зберегти зміни.');
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={ref}
      className="cd-drawer"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => event.target === ref.current && onClose()}
    >
      <form onSubmit={handleSubmit}>
        <button className="cd-close" type="button" aria-label="Закрити" onClick={onClose}>×</button>
        <div className="cd-drawer-body">
          <h2>{title}</h2>
          {children(value, set)}
          {error && <p className="cd-error" role="alert">{error}</p>}
        </div>
        <div className="cd-drawer-footer">
          <button className="cd-save" type="submit" disabled={saving}>
            {saving ? 'Збереження…' : 'Зберегти'}
          </button>
          <button className="cd-cancel" type="button" onClick={onClose}>Скасувати</button>
          {onDelete && (
            <button
              className="cd-remove"
              type="button"
              onClick={() => {
                onDelete();
                onClose();
              }}
            >
              Видалити
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
