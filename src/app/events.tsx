import { BlockRow, Section } from '@/components/Rows';
import { events } from '@/data';

export default function EventsScreen() {
  return (
    <Section>
      {events.map((e) => (
        <BlockRow key={e.title} big={e.day} small={e.mon} title={e.title} meta={e.time} />
      ))}
    </Section>
  );
}
