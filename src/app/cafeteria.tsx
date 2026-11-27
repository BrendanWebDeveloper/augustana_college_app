import { LabelRow, Section } from '@/components/Rows';
import { cafeteria } from '@/data';

export default function CafeteriaScreen() {
  return (
    <Section lead={cafeteria.lead}>
      {cafeteria.meals.map((m) => (
        <LabelRow key={m.name} label={m.meal} title={m.name} meta={m.where} />
      ))}
    </Section>
  );
}
