export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Discord Bot + Web Dashboard
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
          Never Lose a Code Snippet<br />
          <span className="text-[#58a6ff]">from Discord Again</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          SnippetVault monitors your programming Discord servers, automatically extracts code blocks, tags them with AI, and gives you a searchable dashboard to find any snippet instantly.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $8/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No credit card lock-in.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["Auto-detects code blocks", "AI-powered tagging", "Full-text search", "Multi-server support", "Language detection"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-4">Everything you need to organize your community's knowledge</p>
          <div className="text-5xl font-bold text-white mb-1">$8<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-sm text-[#8b949e] mb-6">per server</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited snippet storage",
              "AI tagging & language detection",
              "Full-text search dashboard",
              "Up to 5 Discord servers",
              "Snippet export (JSON/CSV)",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start Saving Snippets
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the bot detect code snippets?",
              a: "SnippetVault monitors messages in your Discord channels and automatically detects any message containing code blocks (wrapped in backticks). It then uses AI to identify the programming language and generate relevant tags."
            },
            {
              q: "Do I need coding experience to set it up?",
              a: "No. After subscribing, you'll receive a simple invite link to add the bot to your server. The web dashboard is ready to use immediately — no configuration required."
            },
            {
              q: "Can I export my saved snippets?",
              a: "Yes. You can export all your snippets at any time in JSON or CSV format from the dashboard, so your data is always portable and never locked in."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} SnippetVault. All rights reserved.
      </footer>
    </main>
  );
}
