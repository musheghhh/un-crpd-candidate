import { ShieldCheck, Eye, Keyboard, Ear, CheckCircle, AlertCircle, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export default function Accessibility() {
  return (
    <div className="bg-surface pb-32">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              Inclusion by Design
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Accessibility<br />Statement
            </h1>
            <p className="text-lg sm:text-xl text-on-primary/80 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-medium">
              My commitment to a barrier-free digital environment for our candidacy, grounded in the approach of "Nothing About Us Without Us."
            </p>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <ShieldCheck size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-8 sm:space-y-10 text-on-surface">
          {/* Commitment Section */}
          <section className="bg-white p-6 sm:p-8 md:p-12 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-6 flex items-center gap-4 text-balance">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <Eye size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              Commitment to Accessibility
            </h2>
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-on-surface-variant leading-relaxed font-medium">
              <p>
                This website is part of my candidacy for the United Nations Committee on the Rights of Persons with Disabilities. Accessibility is not treated as a technical requirement but as a core human rights principle, grounded in the approach of <strong>"Nothing About Us Without Us."</strong>
              </p>
              <p>
                I am committed to ensuring that all users, including persons with disabilities, can access, navigate, and engage with the content of this website independently and with dignity.
              </p>
            </div>
          </section>

          {/* Standards Section */}
          <section className="bg-surface-container-low p-6 sm:p-8 md:p-12 rounded-2xl border border-outline-variant/20 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-6 flex items-center gap-4 text-balance">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <Keyboard size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              Standards and Compliance
            </h2>
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-on-surface-variant leading-relaxed font-medium">
              <p>
                This website has been designed and developed to conform with the <strong>Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA</strong>, seeking to achieve the highest possible standards for all users.
              </p>
              <p>
                These standards guide accessibility across a wide range of disabilities, including visual, auditory, physical, speech, cognitive, and neurological disabilities.
              </p>
            </div>
          </section>

          {/* Features Section */}
          <section className="bg-white p-6 sm:p-8 md:p-12 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold text-primary mb-6 flex items-center gap-4 text-balance">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              Accessibility Features
            </h2>
            <p className="text-base sm:text-lg text-on-surface-variant mb-6 font-medium">To support accessibility, this website includes:</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-on-surface-variant font-bold text-sm sm:text-base">
              {[
                "High contrast colour combinations",
                "Full keyboard navigation",
                "Screen reader compatibility",
                "Clear heading structures",
                "Visible focus indicators",
                "Text alternatives for images",
                "Captioned video content",
                "Transcripts & Visual descriptions"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Ongoing & Limitations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-surface-container-highest/30 p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-4 flex items-center gap-3">
                <Ear className="text-primary w-5 h-5 sm:w-6 sm:h-6" size={24} aria-hidden="true" strokeWidth={2} />
                Ongoing Improvements
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base font-medium">
                Accessibility is an ongoing process. I regularly review and improve the website to address barriers and enhance usability, including through feedback from users with disabilities.
              </p>
            </div>
            <div className="bg-surface-container-highest/30 p-6 sm:p-8 rounded-2xl border border-outline-variant/20 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-4 flex items-center gap-3">
                <AlertCircle className="text-primary w-5 h-5 sm:w-6 sm:h-6" size={24} aria-hidden="true" strokeWidth={2} />
                Limitations
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-sm sm:text-base font-medium">
                While I strive for full accessibility, some content or third-party integrations may not yet fully meet the highest standards. I am actively working to address these issues.
              </p>
            </div>
          </div>

          {/* Feedback Section */}
          <section className="bg-primary text-on-primary p-8 sm:p-12 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 flex items-center gap-4 text-balance">
                <MessageSquare size={32} className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true" strokeWidth={2} />
                Feedback and Contact
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed mb-8 opacity-90 max-w-2xl font-medium">
                If you encounter any accessibility barriers or have suggestions for improvement, I encourage you to contact me. Your feedback is essential in helping improve accessibility for everyone.
              </p>
              <Link 
                to="/contact" 
                className="inline-block w-full sm:w-auto text-center bg-white text-primary px-10 py-5 rounded-lg font-bold text-lg hover:shadow-2xl transition-all focus:ring-4 focus:ring-white/40 focus:outline-none"
              >
                Provide Feedback
              </Link>
            </div>
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          </section>
        </div>
      </div>
    </div>
  );
}
