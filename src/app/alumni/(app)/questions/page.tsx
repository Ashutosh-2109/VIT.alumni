import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { AnswerForm, QuestionCard } from "@/features/questions";

export default async function AlumniQuestionsPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const questions = await caller.questions.getApprovedQuestions();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Questions board</h1>
        <p className="text-muted-foreground">
          Approved questions from students. Share your experience.
        </p>
      </div>
      {questions.length === 0 ? (
        <p className="text-muted-foreground">No approved questions yet.</p>
      ) : (
        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id}>
              <QuestionCard question={q} />
              <AnswerForm questionId={q.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
