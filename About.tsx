import { Eye, User } from "lucide-react";
import { getAboutContent } from "../lib/content";

export default function About() {
  const aboutData = getAboutContent();
  return (
    <div className="bg-surface pb-32">
      {/* Hero Section Header */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary shadow-xl">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              Candidate for UN CRPD 2027-2030
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight tracking-tighter">
              Meet Mushegh<br />Hovsepyan
            </h1>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <User size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Hero Body Section */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-20 items-start">
          <div className="md:col-span-7 md:order-1">
            <div className="space-y-6 sm:space-y-8 text-base sm:text-lg leading-relaxed text-on-surface-variant">
              <div className="border-l-4 border-secondary pl-4 sm:pl-8 py-2">
                <p className="font-bold text-primary text-xl sm:text-2xl leading-snug">
                  {aboutData.hero_text}
                </p>
              </div>
              <p>
                With over a decade of experience across government, civil society, and international organisations, he has worked on legal reform, policy development, human rights monitoring, and strategic litigation to advance the implementation of the Core International Human Rights Instruments.
              </p>
              <p>
                He brings both technical expertise and lived experience as a young person with disabilities, shaping a practical and grounded understanding of how systems affect people’s lives.
              </p>
              <p>
                As a Committee member, he would approach the role with a focus on practical implementation, constructive dialogue, and proactive engagement, ensuring that the Convention is not only interpreted, but effectively applied in real-life contexts.
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:order-2 relative">
            <div aria-hidden="true" className="absolute -top-16 -right-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div aria-hidden="true" className="absolute -bottom-16 -left-16 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 w-full bg-surface rounded-3xl overflow-hidden shadow-xl border-4 border-white transition-transform duration-500 hover:scale-[1.02]">
              <img
                alt="Mushegh Hovsepyan professional portrait"
                className="w-full h-auto block transition-all duration-700 saturate-[1.1]"
                src={aboutData.image}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>


      {/* Vision Statement */}
      <section className="py-16 sm:py-24 px-6">
        <div className="max-w-4xl mx-auto text-center bg-primary rounded-[1.5rem] sm:rounded-[2rem] p-8 sm:p-12 md:p-20 text-on-primary shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
          <Eye className="mx-auto mb-6 sm:mb-8 opacity-80" size={40} aria-hidden="true" strokeWidth={1.5} />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-6 sm:mb-8 tracking-tight">Strategic Vision</h2>
          <blockquote className="text-lg sm:text-xl md:text-2xl font-medium leading-snug italic opacity-90">
            "{aboutData.vision}"
          </blockquote>
          <div className="mt-8 sm:mt-12 h-1 w-16 sm:w-24 bg-secondary mx-auto"></div>
        </div>
      </section>
    </div>
  );
}
