import { TEXTS } from '@constants';
import { CalculatorForm } from '@components';
import './App.scss';

const mainClass = 'calculator';

export default function App() {
  return (
    <section className={mainClass}>
      <div className="container">
        <h1 className={`${mainClass}__title`}>{TEXTS.title}</h1>
        <CalculatorForm />
      </div>
    </section>
  );
}
