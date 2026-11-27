import { BlockRow, Section } from '@/components/Rows';
import { aces } from '@/data';

export default function AcesScreen() {
  return (
    <Section lead={aces.lead}>
      {aces.rows.map((r) => (
        <BlockRow key={r.title} big={r.pts} small="PTS" title={r.title} meta={r.meta} />
      ))}
    </Section>
  );
}
