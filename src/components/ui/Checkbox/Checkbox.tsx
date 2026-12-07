import './Checkbox.scss';

const mainClass = 'checkbox';

type TCheckboxProps = {
  name: string;
  value: string;
  label: string;
  isChecked: boolean;
  onChange: () => void;
};

export function Checkbox({ name, value, label, isChecked, onChange }: TCheckboxProps) {
  return (
    <label className={mainClass}>
      <input
        className={`${mainClass}__box`}
        type="checkbox"
        name={name}
        value={value}
        checked={isChecked}
        onChange={onChange}
      />
      <span className={`${mainClass}__style`} />
      <span className={`${mainClass}__text`}>{label}</span>
    </label>
  );
}
