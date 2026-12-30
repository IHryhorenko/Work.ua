import { useEffect, useRef } from 'react';
import { sanitize } from './richText';

const tools = [
  ['undo', '↶', 'Скасувати дію'],
  ['redo', '↷', 'Повторити дію'],
  ['bold', <b key="b">B</b>, 'Жирний'],
  ['italic', <i key="i">I</i>, 'Курсив'],
  ['underline', <u key="u">U</u>, 'Підкреслений'],
  ['insertUnorderedList', '•≡', 'Маркований список'],
  ['insertOrderedList', '1≡', 'Нумерований список'],
];

export default function RichEditor({ value, onChange, placeholder }) {
  const ref = useRef(null);

  // оновлюємо DOM лише коли значення змінили ззовні, щоб не збивати курсор
  useEffect(() => {
    if (sanitize(ref.current.innerHTML) !== value) ref.current.innerHTML = value;
  }, [value]);

  const emit = () => onChange(sanitize(ref.current.innerHTML));

  return (
    <div className="cd-editor">
      <div className="cd-toolbar" role="toolbar" aria-label="Форматування">
        {tools.map(([command, icon, label]) => (
          <button
            key={command}
            type="button"
            aria-label={label}
            title={label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              ref.current.focus();
              document.execCommand(command);
              emit();
            }}
          >
            {icon}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className="cd-editable"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={placeholder}
        data-placeholder={value ? '' : placeholder}
        onInput={emit}
        onPaste={(event) => {
          event.preventDefault();
          document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
        }}
      />
    </div>
  );
}
