import { Mail, ShieldCheck, Send, CheckCircle2, Loader2 } from "lucide-react";
import { getSiteSettings } from "../lib/content";
import { useForm, ValidationError } from '@formspree/react';

export default function Contact() {
  const siteSettings = getSiteSettings();
  const [state, handleSubmit] = useForm('meevwgzb');

  return (
    <div className="bg-surface pb-32">
      {/* Hero Section Header */}
      <header className="max-w-7xl mx-auto px-6 mb-16 pt-16">
        <div className="relative overflow-hidden bg-primary p-12 md:p-20 rounded-xl text-on-primary shadow-xl">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-xs font-bold tracking-widest px-3 py-1 mb-6 rounded-sm uppercase">
              Get in Touch
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold mb-4 leading-tight tracking-tighter text-balance">
              Contact &<br />Connect
            </h1>
            <div className="w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <Mail size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6" id="main-section">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Column: Direct Contact Info */}
          <section className="lg:w-1/3 space-y-12">
            <div>
              <h2 className="font-headline text-3xl font-bold text-neutral-900 mb-8">Direct Contact</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div aria-hidden="true" className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary shrink-0 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface-variant tracking-wider mb-1 uppercase">Email</p>
                    <a 
                      aria-label={`Send email to ${siteSettings.email}`} 
                      className="text-xl font-headline font-bold text-primary hover:underline underline-offset-8 decoration-2 focus:ring-2 focus:ring-primary focus:outline-none rounded p-0.5 break-all" 
                      href={`mailto:${siteSettings.email}`}
                    >
                      {siteSettings.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-surface-container-low rounded-2xl border border-outline-variant/30">
              <h3 className="font-headline text-xl font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <ShieldCheck className="text-secondary" size={24} />
                Secure & Private
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Your communication is treated with the utmost confidentiality. Information provided here is solely used for responding to your inquiry regarding the CRPD campaign.
              </p>
            </div>
          </section>

          {/* Right Column: Full width form area */}
          <section aria-labelledby="form-heading" className="lg:w-2/3">
            <h2 className="sr-only" id="form-heading">Contact Form</h2>
            
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border border-surface-variant/20 relative overflow-hidden">
              {state.succeeded ? (
                <div 
                  role="alert"
                  aria-live="polite"
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8 shadow-inner">
                    <CheckCircle2 size={56} />
                  </div>
                  <h3 className="text-4xl font-headline font-bold text-neutral-900 mb-4">Message Sent!</h3>
                  <p className="text-on-surface-variant text-xl max-w-sm mx-auto">
                    Thank you for reaching out, Mushegh. We have received your message and will get back to you as soon as possible.
                  </p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="mt-10 px-8 py-3 bg-primary/10 text-primary font-bold rounded-full hover:bg-primary/20 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="mb-10">
                    <h3 className="text-2xl font-headline font-bold text-neutral-900 mb-2 text-balance">Send a Message</h3>
                    <p className="text-on-surface-variant font-medium">Please fill out the form below. All fields are required unless marked as optional.</p>
                  </div>
                  
                  {state.errors && !state.succeeded && (state.errors as any).length > 0 && (
                    <div 
                      role="alert"
                      aria-live="assertive"
                      className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center gap-3"
                    >
                      <span className="shrink-0 w-2 h-2 bg-red-500 rounded-full" />
                      There was an error with your submission. Please check the fields and try again.
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10" noValidate>
                    <div className="flex flex-col gap-3">
                      <label className="font-label font-bold text-on-surface text-base" htmlFor="full_name">Full Name</label>
                      <input
                        aria-required="true"
                        autoComplete="name"
                        className="bg-white border-2 border-outline-variant/60 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/70 transition-all outline-none shadow-sm"
                        id="full_name"
                        name="full_name"
                        placeholder="e.g. Mei Lin"
                        required
                        type="text"
                      />
                      <ValidationError prefix="Full Name" field="full_name" errors={state.errors} className="text-red-700 text-sm font-bold mt-1" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <label className="font-label font-bold text-on-surface text-base" htmlFor="email">Email Address</label>
                      <input
                        aria-required="true"
                        autoComplete="email"
                        className="bg-white border-2 border-outline-variant/60 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/70 transition-all outline-none shadow-sm"
                        id="email"
                        name="email"
                        placeholder="email@domain.com"
                        required
                        type="email"
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-700 text-sm font-bold mt-1" />
                    </div>
                    <div className="flex flex-col gap-3 md:col-span-2">
                      <label className="font-label font-bold text-on-surface text-base" htmlFor="organization">Organization <span className="text-on-surface-variant font-medium text-sm ml-1 opacity-80">(Optional)</span></label>
                      <input
                        autoComplete="organization"
                        className="bg-white border-2 border-outline-variant/60 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/70 transition-all outline-none shadow-sm"
                        id="organization"
                        name="organization"
                        placeholder="Your organization name"
                        type="text"
                      />
                      <ValidationError prefix="Organization" field="organization" errors={state.errors} className="text-red-700 text-sm font-bold mt-1" />
                    </div>
                    <div className="flex flex-col gap-3 md:col-span-2">
                      <label className="font-label font-bold text-on-surface text-base" htmlFor="message">Message</label>
                      <textarea
                        aria-required="true"
                        className="bg-white border-2 border-outline-variant/60 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/70 transition-all outline-none min-h-[180px] resize-y shadow-sm"
                        id="message"
                        name="message"
                        placeholder="How can I assist you regarding the CRPD 2026 campaign?"
                        required
                        rows={6}
                      ></textarea>
                      <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-700 text-sm font-bold mt-1" />
                    </div>
                    <div className="md:col-span-2 pt-4">
                      <button 
                        disabled={state.submitting}
                        className="w-full md:w-auto px-16 py-5 bg-primary text-white font-bold text-xl rounded-2xl shadow-xl hover:bg-primary/95 hover:shadow-primary/20 transition-all active:scale-[0.98] focus:ring-4 focus:ring-primary focus:outline-none flex items-center justify-center gap-4 disabled:opacity-70 disabled:cursor-not-allowed group" 
                        type="submit"
                      >
                        {state.submitting ? (
                          <>
                            <Loader2 size={24} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Submit Message
                            <Send size={22} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
