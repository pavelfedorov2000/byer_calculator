import './Radio.scss';

const mainClass = 'radio';

type TRadioProps = {
  name: string;
  value: string;
  label: string;
  isChecked: boolean;
  onChange: () => void;
};

export function Radio({ name, value, label, isChecked, onChange }: TRadioProps) {
  return (
    <label className={mainClass}>
      <input
        className={`${mainClass}__box`}
        type="radio"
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
