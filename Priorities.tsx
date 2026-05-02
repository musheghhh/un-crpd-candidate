import { Users, Gavel, Network, Layers, CheckCircle, Target } from "lucide-react";
import { Link } from "react-router-dom";

export default function Priorities() {
  const priorities = [
    {
      id: "01",
      title: "Proactive Engagement of Organisations",
      icon: Users,
      description: "Participation of persons with disabilities should not depend on resources or proximity to international processes.",
      points: [
        { title: "Inclusive Outreach", text: "Actively seek input from organisations across all regions, particularly those less represented." },
        { title: "Diverse Engagement", text: "Promote accessible and diverse ways of engagement beyond formal written submissions." },
        { title: "Meaningful Dialogue", text: "Support more continuous, inclusive, and meaningful dialogue with civil society." },
      ],
      bg: "bg-surface-container-low",
    },
    {
      id: "02",
      title: "Advancing the Development of CRPD standards",
      icon: Gavel,
      description: "While the Convention clearly recognises rights, some provisions remain insufficiently understood and require clearer interpretation to support consistent implementation by States.",
      points: [
        { title: "Article 17: Integrity of the person", text: "Focus on autonomy and informed consent." },
        { title: "Article 18: Liberty of movement", text: "Particularly in access to identity documentation." },
        { title: "Article 22: Privacy", text: "Especially in the context of digital systems, algorithmic decision-making, and surveillance." },
      ],
      bg: "bg-surface-container-lowest",
    },
    {
      id: "03",
      title: "Strengthening Coherence across the UN system",
      icon: Network,
      description: "Disability inclusion is addressed by multiple actors, including at the local level, but not always in a consistent or coordinated way.",
      points: [
        { title: "UN Agency Cooperation", text: "Promote closer cooperation between the Committee and UN agencies, funds and programmes." },
        { title: "Human Rights Alignment", text: "Encourage alignment between human rights standards and development and humanitarian efforts." },
        { title: "Policy Integration", text: "Support the integration of the Convention into policies and programmes across sectors." },
      ],
      bg: "bg-surface-container-low",
    },
    {
      id: "04",
      title: "Deepening Intersectional Analysis",
      icon: Layers,
      description: "The experiences of persons with disabilities are shaped by multiple and overlapping factors, including gender, age, displacement, and socioeconomic conditions.",
      points: [
        { title: "Systematic Integration", text: "Systematically integrate intersectional perspectives into its work." },
        { title: "Underrepresented Groups", text: "Pay greater attention to underrepresented groups and regions worldwide." },
        { title: "Conflict & Displacement", text: "Address the realities of conflict, displacement, and poverty." },
        { title: "Cultural Contexts", text: "Recognise diverse cultural and community contexts." },
      ],
      bg: "bg-surface-container-lowest",
    },
  ];

  return (
    <div className="bg-surface pb-32">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              UN CRPD Candidacy
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Strategic<br />Priorities
            </h1>
            <p className="text-lg sm:text-xl text-on-primary/80 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-medium">
              A forward-looking roadmap to strengthen the global disability rights framework through bold leadership and collaborative action.
            </p>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <Target size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Priorities Grid */}
      <div className="max-w-7xl mx-auto px-6 space-y-12 sm:space-y-16">
        {priorities.map((priority, index) => (
          <section key={priority.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className={`md:col-span-4 md:sticky md:top-32 ${index % 2 !== 0 ? "md:order-2" : ""}`}>
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <priority.icon className="text-primary w-8 h-8 sm:w-10 sm:h-10" size={40} aria-hidden="true" strokeWidth={2} />
                <span className="text-primary font-bold text-base sm:text-lg tracking-tight">{priority.id}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-on-surface leading-tight mb-3 sm:mb-4">{priority.title}</h2>
              <div className="h-1 w-10 sm:w-12 bg-primary rounded-full"></div>
            </div>
            <div className={`md:col-span-8 ${priority.bg} p-6 sm:p-8 md:p-12 rounded-xl border border-outline-variant/10 shadow-sm ${index % 2 !== 0 ? "md:order-1" : ""}`}>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-6 sm:mb-8">
                {priority.description}
              </p>
              <ul className="space-y-4 sm:space-y-6">
                {priority.points.map((point, pIndex) => (
                  <li key={pIndex} className="flex gap-4">
                    <CheckCircle className="text-primary-container shrink-0 w-5 h-5 sm:w-6 sm:h-6" size={24} aria-hidden="true" strokeWidth={2} />
                    <span className="text-on-surface text-sm sm:text-base leading-relaxed">
                      <strong className="block text-primary font-bold">{point.title}</strong>
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 mt-24 sm:mt-32 text-center">
        <div className="bg-surface-container-highest p-8 sm:p-16 rounded-xl">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">A Shared Vision for Inclusion</h3>
          <p className="text-on-surface-variant text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            These priorities are the result of years of advocacy and collaboration with global disability leaders. Together, we can make 2027-2030 a landmark period for the CRPD.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/contact"
              className="bg-primary text-on-primary px-8 py-3 rounded-md font-bold hover:shadow-lg transition-all focus:ring-4 focus:ring-primary/20 focus:outline-none"
            >
              Support the Candidacy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
