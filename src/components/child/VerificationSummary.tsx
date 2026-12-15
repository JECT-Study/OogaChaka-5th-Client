import { CHILD_MISSION_MESSAGES } from '@/constants/childMission';

export default function VerificationSummary({ title, points }: { title: string; points: number }) {
  return (
    <section className="bg-lavender-grey-50 flex flex-col gap-1 rounded-[16px] px-4 py-4">
      <span className="text-label-1-normal text-space-indigo-600">
        {CHILD_MISSION_MESSAGES.points(points)}
      </span>
      <h2 className="text-body-1-reading text-label-normal">{title}</h2>
    </section>
  );
}
