import { MONTHS } from './options';

export function Input({ label, value, onChange, ...props }) {
  return (
    <input
      className="cd-input"
      aria-label={label}
      placeholder={props.required ? `${label}*` : label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      {...props}
    />
  );
}

export function Select({ label, value, onChange, options, required }) {
  return (
    <select
      className="cd-input"
      aria-label={label}
      required={required}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{required ? `${label}*` : label}</option>
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
}

export function Checkbox({ label, checked, onChange, type = 'checkbox', name }) {
  return (
    <label className="cd-check">
      <input type={type} name={name} checked={checked} onChange={(event) => onChange(event.target.checked)} />
      {label}
    </label>
  );
}

export function Currency({ value, onChange }) {
  return (
    <div className="cd-currency" role="group" aria-label="Валюта">
      {['₴', '$'].map((item) => (
        <button key={item} type="button" aria-pressed={value === item} onClick={() => onChange(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export function BirthDate({ value, onChange }) {
  const year = new Date().getFullYear();
  return (
    <div className="cd-three">
      <Input label="День" type="number" min={1} max={31} value={value.day}
        onChange={(day) => onChange({ ...value, day })} />
      <Select label="Місяць" options={MONTHS} value={value.month}
        onChange={(month) => onChange({ ...value, month })} />
      <Input label="Рік" type="number" min={year - 100} max={year - 14} value={value.year}
        onChange={(y) => onChange({ ...value, year: y })} />
    </div>
  );
}

export function Period({ value, set }) {
  const years = { type: 'number', min: 1950, max: 2100 };
  return (
    <div className="cd-two">
      <div>
        <h3>Початок роботи</h3>
        <div className="cd-two">
          <Select label="Місяць" options={MONTHS} value={value.startMonth} onChange={set('startMonth')} />
          <Input label="Рік" {...years} value={value.startYear} onChange={set('startYear')} />
        </div>
      </div>
      <div>
        <div className="cd-between">
          <h3>Закінчення</h3>
          <Checkbox label="Ще працюю" checked={value.current} onChange={set('current')} />
        </div>
        <fieldset className="cd-two" disabled={value.current}>
          <Select label="Місяць" options={MONTHS} value={value.endMonth} onChange={set('endMonth')} />
          <Input label="Рік" {...years} value={value.endYear} onChange={set('endYear')} />
        </fieldset>
      </div>
    </div>
  );
}
