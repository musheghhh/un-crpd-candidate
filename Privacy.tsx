import { Lock, Shield, Eye, FileText } from "lucide-react";

export default function Privacy() {
  return (
    <div className="bg-surface pb-32">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary shadow-xl">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              Data Protection
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Privacy<br />Policy
            </h1>
            <p className="text-lg sm:text-xl text-on-primary/80 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-bold">
              How I protect your data and respect your privacy throughout the candidacy engagement.
            </p>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <Lock size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-8 sm:space-y-12 text-on-surface">
          <section className="bg-white p-6 sm:p-8 md:p-12 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-primary mb-6 flex items-center gap-4 text-balance">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <Shield size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              Data Protection
            </h2>
            <p className="leading-relaxed mb-6 text-base sm:text-lg font-medium">
              Your privacy is of paramount importance to the Mushegh Hovsepyan campaign. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you visit our website.
            </p>
            <p className="leading-relaxed text-base sm:text-lg font-medium">
              We only collect information that is necessary for the purposes of campaign engagement, communication, and improving our digital services.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-4 flex items-center gap-4">
                <Eye className="text-primary w-5 h-5 sm:w-6 sm:h-6" size={24} aria-hidden="true" strokeWidth={2} />
                Information We Collect
              </h3>
              <ul className="text-on-surface-variant space-y-3 list-disc pl-5 font-bold text-sm sm:text-base">
                <li>Contact information (Name, Email) via our contact forms</li>
                <li>Usage data (browser type) for security and analytics</li>
                <li>Communication preferences</li>
              </ul>
            </div>
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-4 flex items-center gap-4">
                <FileText className="text-primary w-5 h-5 sm:w-6 sm:h-6" size={24} aria-hidden="true" strokeWidth={2} />
                Your Rights
              </h3>
              <ul className="text-on-surface-variant space-y-3 list-disc pl-5 font-bold text-sm sm:text-base">
                <li>Right to access your personal data</li>
                <li>Right to rectification of incorrect data</li>
                <li>Right to erasure ("Right to be forgotten")</li>
                <li>Right to restrict processing</li>
              </ul>
            </div>
          </div>

          <section className="bg-surface-container-highest/20 p-6 sm:p-10 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-primary mb-6">Cookies</h2>
            <p className="leading-relaxed text-on-surface-variant text-base sm:text-lg font-bold">
              We use cookies to enhance your browsing experience and analyze our traffic. By using our website, you consent to our use of cookies in accordance with this policy. You can manage your cookie preferences through your browser settings at any time.
            </p>
          </section>

          <footer className="text-center pt-8">
            <p className="text-on-surface-variant font-medium">
              Last Updated: April 2026
            </p>
            <p className="text-on-surface-variant mt-2">
              For any privacy-related inquiries, please contact <a href="mailto:mushegh@dra.am" className="text-primary font-bold hover:underline">mushegh@dra.am</a>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
