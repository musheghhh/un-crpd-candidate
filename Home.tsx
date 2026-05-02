import { Video, ArrowRight, FileText, Download, Users, Gavel, Network, Layers, ExternalLink, Eye, EyeOff, ChevronDown, ChevronUp, Globe, BarChart, Heart, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { getHomeContent, getPriorities } from "../lib/content";
import { useState } from "react";

const iconMap: Record<string, any> = {
  Users, Gavel, Network, Layers, Globe, BarChart
};

export default function Home() {
  const [showVisualDescription, setShowVisualDescription] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const homeData = getHomeContent();
  const prioritiesData = getPriorities();
  const prioritiesRaw = prioritiesData.priorities || [];
  
  const priorities = prioritiesRaw.map((p: any) => ({
    ...p,
    icon: iconMap[p.icon] || Users
  }));

  return (
    <div>
      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="relative min-h-[85vh] flex items-center px-6 md:px-12 py-12 md:py-20 overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          <div className="z-10 order-2 lg:order-1 flex flex-col pt-12 pb-8 lg:pt-20 lg:pb-20">
            <span className="inline-block py-1.5 px-4 bg-primary text-on-primary text-xs font-bold rounded-full mb-8 tracking-widest self-start uppercase">
              {homeData.candidate_tag}
            </span>
            <h1 
              className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold text-primary leading-[1.05] mb-8 tracking-tighter"
              id="hero-heading"
            >
              {homeData.hero_title}
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl mb-12 leading-relaxed font-medium">
              Armenia's First Candidate for the UN Committee on the Rights of Persons with Disabilities
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                aria-label="Watch Campaign Video"
                className="flex items-center justify-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300 focus:ring-4 focus:ring-primary/40 focus:outline-none active:scale-95"
                onClick={() => document.getElementById('campaign-video')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Video size={24} aria-hidden="true" />
                Watch Campaign Video
              </button>
              <button 
                className="flex items-center justify-center gap-3 border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-surface-container-low transition-all focus:ring-4 focus:ring-primary/40 focus:outline-none active:scale-95"
                onClick={() => document.getElementById('priorities-heading')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Priorities
              </button>
            </div>
          </div>
          <div className="relative order-1 lg:order-2 hidden lg:flex flex-col pt-12 pb-8 lg:pt-20 lg:pb-20">
            <div aria-hidden="true" className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div aria-hidden="true" className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 rounded-[2rem] overflow-hidden flex-1 bg-[#8fb0c4] border-4 border-white shadow-2xl">
              <img
                alt="Professional portrait of Mushegh Hovsepyan"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 saturate-[1.1]"
                src="/Mushegh_portrait.png"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          {/* Mobile view of image - matches original aspect ratio */}
          <div className="relative order-1 lg:order-2 lg:hidden mb-8">
            <div aria-hidden="true" className="absolute -top-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 rounded-[2rem] overflow-hidden aspect-[4/5] bg-[#8fb0c4] border-4 border-white shadow-xl">
              <img
                alt="Professional portrait of Mushegh Hovsepyan"
                className="w-full h-full object-cover transition-all duration-700 saturate-[1.1]"
                src="/Mushegh_portrait.png"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section aria-labelledby="video-section-heading" className="bg-surface-container-low py-16 sm:py-24 px-6 md:px-12 scroll-mt-20" id="campaign-video">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-3 sm:mb-4" id="video-section-heading">My Vision for the CRPD Committee</h2>
            <p className="text-base sm:text-lg text-on-surface-variant font-medium">In English and International Sign Language. Closed captions are available in multiple languages.</p>
          </div>
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            <iframe
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              aria-label="Campaign vision video with English and Armenian accessibility features"
              className="absolute top-0 left-0 w-full h-full border-0"
              src="https://www.youtube.com/embed/x41kN638HsE"
              title="Campaign Vision Video: Mushegh Hovsepyan for UN CRPD Committee"
            ></iframe>
          </div>

          {/* Accessibility Controls */}
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => setShowVisualDescription(!showVisualDescription)}
              aria-expanded={showVisualDescription}
              aria-controls="visual-description-content"
              className="flex items-center gap-2 sm:gap-3 bg-white/60 hover:bg-white/80 transition-colors px-4 sm:px-6 py-3 rounded-lg border border-outline-variant/20 text-primary font-bold text-xs sm:text-sm focus:ring-4 focus:ring-primary/10 focus:outline-none"
            >
              {showVisualDescription ? <EyeOff size={18} /> : <Eye size={18} />}
              {showVisualDescription ? "Hide Visual Description" : "Show Visual Description"}
            </button>

            <button
              onClick={() => setShowTranscript(!showTranscript)}
              aria-expanded={showTranscript}
              aria-controls="transcript-content"
              className="flex items-center gap-2 sm:gap-3 bg-white/60 hover:bg-white/80 transition-colors px-4 sm:px-6 py-3 rounded-lg border border-outline-variant/20 text-primary font-bold text-xs sm:text-sm focus:ring-4 focus:ring-primary/10 focus:outline-none"
            >
              <FileText size={18} />
              {showTranscript ? "Hide Transcript" : "Show Transcript"}
            </button>
          </div>

          {showVisualDescription && (
            <div id="visual-description-content" className="overflow-hidden">
              <div className="mt-4 bg-white/40 p-6 sm:p-8 rounded-xl border border-outline-variant/20">
                <div className="text-on-surface-variant leading-relaxed text-sm font-medium space-y-4">
                  <p>
                    The video features a young adult man—Mushegh Hovsepyan—with light skin, short dark hair, and a trimmed beard, speaking directly to the camera in a calm and focused manner. He is wearing a button-up shirt and uses natural hand gestures as he speaks. He is positioned on the left side of the frame against a neutral, softly lit background that keeps the focus on him. On the right side of the screen, International Sign interpreter Ayesha Ramjugernath appears, with her dark hair tied back and wearing a black outfit. She provides continuous interpretation throughout the video, using expressive facial movements and clear, precise hand signs. Subtitles are displayed at the bottom of the screen.
                  </p>
                  <p>
                    As the video progresses, it alternates between this direct address and archival footage that illustrates the speaker’s professional work and public engagement. In these scenes, he is shown participating in a televised discussion in a studio setting, seated across from a host, as well as speaking in panel discussions and public forums where he engages with other participants using a microphone. The footage also includes moments from formal institutional environments, including a parliamentary chamber, where he stands at a podium addressing an audience. Additional scenes show him taking part in meetings and discussions, reviewing documents, and interacting with colleagues in professional settings. The transitions between the speaking segments and archival footage are smooth, maintaining a consistent focus on the speaker and the ongoing sign language interpretation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {showTranscript && (
            <div id="transcript-content" className="overflow-hidden">
              <div className="mt-4 bg-white/40 p-6 sm:p-8 rounded-xl border border-outline-variant/20">
                <div className="text-on-surface-variant leading-relaxed text-sm font-medium space-y-6">
                  <p><strong>[0:00:00]</strong> I belong to a generation of advocates whose work began after the adoption of the Convention on the Rights of Persons with Disabilities and has been shaped by its human rights framework. My name is Mushegh Hovsepyan, and I'm honored to be nominated as Armenia's first candidate for the United Nations Committee on the Rights of Persons with Disabilities. From legal reform and monitoring to strategic litigation, my work over the past decade has focused on advancing the implementation of the Convention. I also bring lived experience as a person with disabilities, which informs my understanding of the invisible barriers often built into bureaucratic systems.</p>
                  <p><strong>[0:00:35]</strong> If elected to the Committee, I would focus on four priorities.</p>
                  <p><strong>[0:00:39] Priority 1: Proactive Engagement.</strong> First, strengthening proactive engagement with organizations of persons with disabilities. I know from experience how difficult it can be for grassroots organizations to access international mechanisms. If we want to understand realities on the ground, the Committee should actively seek voices, not only wait for submissions.</p>
                  <p><strong>[0:00:57] Priority 2: Developing Standards.</strong> Second, developing stronger guidance on underexplored articles of the Convention, including those related to integrity of the person, liberty of movement and nationality, and privacy, particularly as digital governance systems and artificial intelligence increasingly shape public services and decision-making.</p>
                  <p><strong>[0:01:16] Priority 3: UN System Coherence.</strong> Third, strengthening coherence between CRPD Committee and the broader United Nations system, including UN agencies. Stronger coordination can help ensure that the Convention's principles are reflected consistently across UN programmes.</p>
                  <p><strong>[0:01:30] Priority 4: Intersectional Analysis.</strong> And fourth, deepening intersectional analysis, ensuring that the experiences of persons with disabilities who are also refugees, displaced persons, indigenous persons, or older persons are reflected in the Committee's work.</p>
                  <p><strong>[0:01:42]</strong> If entrusted with this responsibility, I will serve guided by the text, object, and purpose of the Convention, with independence, expertise, and a spirit of constructive cooperation with States, civil society, and organizations of persons with disabilities worldwide. Thank you.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quote Section */}
      <section aria-label="Expertise quote" className="py-20 sm:py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-medium text-on-surface leading-snug">
            "The CRPD was built on <span className="font-bold text-primary">participation</span>. Its future depends on <span className="italic">broad and meaningful</span> engagement."
          </blockquote>
        </div>
      </section>

      {/* Priorities Grid */}
      <section aria-labelledby="priorities-heading" className="py-16 sm:py-24 px-6 md:px-12 bg-surface-container-low scroll-mt-20" id="priorities-heading">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-4" id="priorities-heading">Strategic Priorities</h2>
            <div aria-hidden="true" className="h-1.5 sm:h-2 w-20 sm:w-24 bg-primary"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {priorities.map((priority, index) => (
              <article
                key={index}
                className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl flex flex-col justify-between transition-all hover:shadow-lg border border-outline-variant/20 shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-xl flex items-center justify-center mb-4 sm:mb-6 shadow-sm">
                    <priority.icon size={20} sm:size={24} aria-hidden="true" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-primary leading-tight">{priority.title}</h3>
                  <p className="text-on-surface-variant text-base sm:text-lg font-medium leading-relaxed mb-6">
                    {priority.description}
                  </p>
                </div>
                <Link
                  to="/priorities"
                  aria-label={`Learn more about ${priority.title}`}
                  className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-4 transition-all focus:ring-2 focus:ring-primary focus:outline-none rounded py-1 px-2 w-fit"
                >
                  Learn More
                  <ArrowRight size={16} aria-hidden="true" strokeWidth={2} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible "Why Mushegh Hovsepyan" Section */}
      <section aria-labelledby="why-mushegh-heading" className="py-20 sm:py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary mb-4 sm:mb-6 text-balance" id="why-mushegh-heading">
              Why Mushegh Hovsepyan
            </h2>
            <div aria-hidden="true" className="h-1 sm:h-1.5 w-16 sm:w-24 bg-secondary mx-auto mb-6 sm:mb-8"></div>
            <p className="text-on-surface-variant text-lg sm:text-xl md:text-2xl font-bold max-w-3xl mx-auto leading-relaxed">
              Bringing a unique synthesis of institutional expertise and first-hand perspective to the Committee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
            {[
              {
                icon: Globe,
                title: "First Candidate from Armenia",
                text: "The first candidacy from Armenia, contributing to more balanced geographical representation and bringing perspectives shaped by transition, reform, and conflict-affected contexts."
              },
              {
                icon: ShieldCheck,
                title: "Proactive Transparency and Accountability",
                text: "A commitment to go beyond formal requirements by publicly disclosing affiliations, financial links, and external engagements, strengthening trust, independence, and credibility in the Committee’s work."
              },
              {
                icon: Gavel,
                title: "Bridging Policy and Implementation",
                text: "Extensive experience in legal reform, CRPD monitoring, and translating international standards into practical implementation at national and international levels."
              },
              {
                icon: Heart,
                title: "Lived Experience with Systemic Impact",
                text: "Lived experience as a person with multiple disabilities, combined with professional expertise, enabling a grounded understanding of real barriers and the ability to translate them into effective policy solutions."
              }
            ].map((item, index) => (
              <article
                key={index}
                className="flex flex-col sm:flex-row gap-6 p-6 sm:p-8 bg-white rounded-2xl border border-outline-variant/30 hover:border-primary/30 transition-all shadow-sm"
              >
                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center bg-primary text-white shadow-sm">
                  <item.icon size={32} className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-primary mb-3 leading-tight">{item.title}</h3>
                  <p className="text-on-surface-variant text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section aria-labelledby="cta-heading" className="py-16 sm:py-24 bg-secondary text-on-secondary overflow-hidden relative">
        <div aria-hidden="true" className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #1F1C1F 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 sm:gap-12 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 leading-tight text-primary" id="cta-heading">Stand with Mushegh.</h2>
            <p className="text-base sm:text-lg md:text-xl text-primary/90 leading-relaxed font-bold">
              If you have questions or suggestions to support the candidacy, please contact me.
            </p>
          </div>
          <Link 
            to="/contact"
            className="w-full sm:w-auto bg-primary text-on-primary px-10 py-5 rounded-lg font-bold text-lg sm:text-xl hover:shadow-2xl transition-all shadow-xl whitespace-nowrap focus:ring-4 focus:ring-primary/40 focus:outline-none inline-block text-center"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
