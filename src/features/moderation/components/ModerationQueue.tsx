"use client";

import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { toast } from "sonner";

export function ModerationQueue() {
  const utils = api.useUtils();
  const { data: pending, isLoading } = api.moderation.getPendingQuestions.useQuery();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const approve = api.moderation.approveQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question approved");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const reject = api.moderation.rejectQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question rejected");
      setRejectingId(null);
      setReason("");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) {
    return <p className="text-muted-foreground font-body-md">Loading queue...</p>;
  }

  if (!pending?.length) {
    return <p className="text-muted-foreground font-body-md">No pending questions right now. All caught up.</p>;
  }

  return (
    <div className="flex flex-col gap-lg max-w-4xl">
      {pending.map((q) => (
        <article key={q.id} className="bg-surface-container-low border border-white/5 rounded-xl p-lg flex flex-col gap-md transition-all hover:scale-[1.01] hover:border-white/15 relative overflow-hidden group">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-white/10 bg-secondary-container/30 flex items-center justify-center text-secondary font-bold">
                {q.student.anonymousName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-label-md font-label-md text-on-surface flex items-center gap-2">
                  {q.student.anonymousName}
                </h3>
                <p className="text-label-sm font-label-sm text-on-surface-variant mt-1">
                  Submitted {new Date(q.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-full px-3 py-1">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(173,198,255,0.8)]"></span>
              <span className="text-label-sm font-label-sm">Pending Review</span>
            </div>
          </div>
          <div className="pl-[60px]">
            <p className="text-body-md font-body-md text-on-surface-variant whitespace-pre-wrap">{q.content}</p>
          </div>

          {rejectingId === q.id ? (
            <div className="pl-[60px] flex flex-col gap-3 mt-4 border-t border-white/5 pt-4">
              <label className="text-label-sm font-label-sm text-on-surface">Rejection Reason</label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain what should be changed..."
                className="w-full bg-surface-container border border-white/10 rounded-lg p-3 text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => { setRejectingId(null); setReason(""); }} className="px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors font-label-md text-label-md">Cancel</button>
                <button
                  disabled={reason.trim().length < 10 || reject.isPending}
                  onClick={() => reject.mutate({ questionId: q.id, reason: reason.trim() })}
                  className="bg-error text-on-error px-4 py-2 rounded-lg font-label-md text-label-md disabled:opacity-50"
                >
                  {reject.isPending ? "Rejecting..." : "Confirm Rejection"}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-end gap-3 mt-2 border-t border-white/5 pt-4">
              <button
                onClick={() => setRejectingId(q.id)}
                className="bg-error-container text-error hover:bg-error hover:text-on-error px-lg py-2 rounded-lg text-label-md font-label-md transition-colors flex items-center gap-2"
                disabled={approve.isPending || reject.isPending}
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
                Reject
              </button>
              <button
                onClick={() => approve.mutate({ questionId: q.id })}
                className="bg-tertiary text-on-tertiary hover:bg-tertiary-fixed shadow-[0px_4px_12px_rgba(78,222,163,0.15)] px-lg py-2 rounded-lg text-label-md font-label-md transition-colors flex items-center gap-2"
                disabled={approve.isPending || reject.isPending}
              >
                <span className="material-symbols-outlined text-[18px]">check</span>
                {approve.isPending && approve.variables?.questionId === q.id ? "Approving..." : "Approve"}
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
