import { ModerationQueue } from "@/features/moderation";

export default function ModeratorQueuePage() {
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
        <div>
          <h2 className="text-headline-xl font-headline-xl text-on-surface mb-2">Pending Questions</h2>
          <p className="text-body-lg font-body-lg text-on-surface-variant">Review and approve student inquiries before they appear in the main feed.</p>
        </div>
        <div className="flex items-center gap-sm bg-surface-container-low border border-white/5 rounded-full p-1 shadow-sm">
          <button className="bg-surface-variant text-on-surface px-4 py-2 rounded-full text-label-sm font-label-sm transition-colors">All Pending</button>
        </div>
      </div>
      <ModerationQueue />
    </>
  );
}
