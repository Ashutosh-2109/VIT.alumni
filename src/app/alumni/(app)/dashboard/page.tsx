import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { db } from "@/server/db";

export default async function AlumniDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const profile = await caller.profiles.getAlumniProfile();
  const questions = await caller.questions.getApprovedQuestions();

  const answerCount = profile
    ? await db.answer.count({ where: { alumniId: profile.id } })
    : 0;

  return (
    <>
      <aside className="lg:col-span-3 flex flex-col gap-6">
        <div className="bg-surface-container-low border border-white/5 rounded-xl p-6 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex flex-col items-center text-center relative z-10">
            <div className="w-20 h-20 rounded-full bg-surface-variant mb-4 border-2 border-primary/20 flex items-center justify-center">
               <span className="material-symbols-outlined text-[40px] text-muted-foreground">person</span>
            </div>
            <h2 className="text-headline-md font-headline-md text-on-surface mb-1">{profile?.displayName || "Alumni"}</h2>
            <p className="text-body-md font-body-md text-primary font-medium mb-1">{profile?.jobTitle || "Professional"}</p>
            <p className="text-label-sm font-label-sm text-on-surface-variant mb-4">{profile?.company || "Company"}</p>
            
            <div className="w-full grid grid-cols-2 gap-2 border-t border-white/5 pt-4">
              <div className="text-center">
                <span className="block text-headline-lg-mobile font-headline-lg-mobile text-on-surface">{answerCount}</span>
                <span className="block text-label-sm font-label-sm text-on-surface-variant">Answers Given</span>
              </div>
              <div className="text-center">
                <span className="block text-headline-lg-mobile font-headline-lg-mobile text-tertiary">98%</span>
                <span className="block text-label-sm font-label-sm text-on-surface-variant">Helpful Rate</span>
              </div>
            </div>
          </div>
        </div>

        {profile && profile.tags.length > 0 && (
          <div className="bg-surface-container-low border border-white/5 rounded-xl p-6 shadow-sm hidden md:block">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-outline">tune</span>
              <h3 className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Expertise Filters</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.tags.map(tag => (
                <button key={tag.id} className="px-3 py-1.5 bg-surface-variant text-on-surface border border-transparent rounded-lg text-label-sm font-label-sm transition-colors duration-200">
                  {tag.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      <section className="lg:col-span-9 flex flex-col gap-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
          <div>
            <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-surface flex items-center gap-3">
              Action Required
              <span className="inline-flex items-center justify-center bg-error-container text-on-error-container text-label-sm font-label-sm rounded-full w-6 h-6">{questions.length}</span>
            </h1>
            <p className="text-body-md font-body-md text-on-surface-variant mt-1">Approved questions matching your expertise.</p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {questions.length === 0 ? (
            <p className="text-muted-foreground font-body-md">No open questions at the moment.</p>
          ) : (
            questions.map(q => (
              <article key={q.id} className="bg-surface-container-low border border-white/5 rounded-xl p-6 transition-all duration-200 hover:scale-[1.01] hover:border-white/15 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative group flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary font-bold text-label-sm">
                      {q.student.anonymousName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <span className="block text-label-md font-label-md text-on-surface">{q.student.anonymousName}</span>
                      <span className="block text-label-sm font-label-sm text-on-surface-variant">{new Date(q.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-headline-md font-headline-md text-on-surface mb-2 whitespace-pre-wrap">{q.content}</h3>
                </div>
                <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/5">
                  <button className="bg-[#A855F7] text-white rounded-lg px-6 py-2.5 text-label-md font-label-md hover:bg-primary-container hover:text-on-primary-container transition-all shadow-[0px_10px_20px_rgba(168,85,247,0.15)] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">edit_document</span> Draft Answer
                  </button>
                  <div className="flex gap-2">
                    <button className="p-2 text-outline hover:text-primary transition-colors rounded-full hover:bg-white/5" title="Save for later">
                      <span className="material-symbols-outlined">bookmark_add</span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </>
  );
}
