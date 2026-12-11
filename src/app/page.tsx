import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px]"></div>
      </div>

      {/* Navigation */}
      <header className="w-full py-md px-gutter fixed top-0 z-50 glass-panel border-b-0">
        <div className="max-w-container-max mx-auto flex justify-between items-center">
          <div className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
            VIT.alumni
          </div>
          <div className="flex gap-md">
            <Link
              className="px-lg py-sm rounded-lg font-label-md text-label-md text-on-surface hover:bg-white/5 transition-colors duration-200"
              href="/login"
            >
              Sign In
            </Link>
            <Link
              className="px-lg py-sm rounded-lg bg-[#A855F7] text-white font-label-md text-label-md glow-shadow hover:bg-[#9333EA] transition-all duration-200 scale-100 hover:scale-[1.02]"
              href="/register"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow pt-[100px] flex flex-col items-center justify-center px-gutter w-full max-w-container-max mx-auto gap-xl pb-xl">
        {/* Hero Section */}
        <section className="w-full max-w-3xl text-center flex flex-col items-center gap-md mt-xl md:mt-[102px]">
          <h1 className="font-headline-xl text-headline-xl md:text-[56px] md:leading-[1.1] text-on-surface tracking-tight">
            Connect with verified alumni. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">
              Ask anonymously.
            </span>{" "}
            <br className="hidden md:block" />
            Learn authentically.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-sm">
            The exclusive digital lounge for rigorous career development and unfiltered campus insights. Restricted access ensures quality discourse.
          </p>
          <div className="flex flex-col sm:flex-row gap-md mt-lg">
            <Link
              href="/register"
              className="px-xl py-md rounded-xl bg-[#A855F7] text-white font-label-md text-label-md glow-shadow hover:bg-[#9333EA] transition-all duration-200 scale-100 hover:scale-[1.02] flex items-center justify-center gap-sm"
            >
              Get Started <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              href="/login"
              className="px-xl py-md rounded-xl border border-[#3B82F6] text-[#3B82F6] font-label-md text-label-md hover:bg-[#3B82F6]/10 transition-colors duration-200 flex items-center justify-center"
            >
              Sign In
            </Link>
          </div>
        </section>

        {/* Bento Grid: How It Works */}
        <section className="w-full mt-xl mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-center text-on-surface mb-lg">
            How it Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Step 1 */}
            <div className="glass-panel p-lg rounded-xl flex flex-col gap-sm hover:scale-[1.01] hover:border-white/15 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110"></div>
              <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-white/5 mb-sm relative z-10">
                <span className="material-symbols-outlined text-primary text-[24px]">school</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface relative z-10">
                1. Join with Uni Email
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                Secure your spot. Verification ensures a high-trust environment restricted to actual students and alumni.
              </p>
            </div>
            {/* Step 2 */}
            <div className="glass-panel p-lg rounded-xl flex flex-col gap-sm hover:scale-[1.01] hover:border-white/15 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110"></div>
              <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-white/5 mb-sm relative z-10">
                <span className="material-symbols-outlined text-[#3B82F6] text-[24px]">visibility_off</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface relative z-10">
                2. Ask Anonymously
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                Post your burning questions without the pressure of a public profile. Focus on the discourse, not the ego.
              </p>
            </div>
            {/* Step 3 */}
            <div className="glass-panel p-lg rounded-xl flex flex-col gap-sm hover:scale-[1.01] hover:border-white/15 transition-all duration-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110"></div>
              <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-white/5 mb-sm relative z-10">
                <span className="material-symbols-outlined text-tertiary text-[24px]">forum</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface relative z-10">
                3. Learn from Alumni
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant relative z-10">
                Receive nuanced, direct advice from verified graduates who have navigated the path you&apos;re on.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full py-lg px-gutter border-t border-white/5 bg-surface-container-low text-center mt-auto">
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          © {new Date().getFullYear()} VIT.alumni. Restricted Access.
        </p>
      </footer>
    </>
  );
}
