import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { useState } from "react";

export default function QA() {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const faqs = [
    {
      id: 1,
      question: "What is the Committee on the Rights of Persons with Disabilities and what does it do?",
      answer: (
        <div className="space-y-4">
          <p>The Committee on the Rights of Persons with Disabilities is a body of 18 independent experts that monitors how countries implement the Convention on the Rights of Persons with Disabilities.</p>
          <p>In practice, this means the Committee:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Reviews reports submitted by countries</li>
            <li>Issues recommendations to improve laws and policies</li>
            <li>Interprets the Convention through general comments</li>
            <li>Examines individual complaints (if the country allows it)</li>
            <li>Investigates serious or systematic violations</li>
          </ul>
          <p>Its work shapes how disability rights are understood and applied worldwide.</p>
        </div>
      ),
    },
    {
      id: 2,
      question: "Are Committee members representing their countries?",
      answer: (
        <div className="space-y-4">
          <p>No. Even though they are nominated and elected by governments, members:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Serve in their personal capacity</li>
            <li>Must be independent and impartial</li>
            <li>Do not represent their country or region</li>
          </ul>
        </div>
      ),
    },
    {
      id: 3,
      question: "Who can become a member of the Committee?",
      answer: (
        <div className="space-y-4">
          <p>Candidates must:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Be persons of high moral character</li>
            <li>Have recognized expertise in human rights or disability rights</li>
            <li>Be able to act independently</li>
          </ul>
          <p>States nominate candidates, but the individual is elected, not the country.</p>
        </div>
      ),
    },
    {
      id: 4,
      question: "How long do members serve and how is the Committee structured?",
      answer: (
        <div className="space-y-4">
          <p>The Committee has 18 members. Members serve:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Four-year terms</li>
            <li>With the possibility of one re-election</li>
          </ul>
          <p>Elections are staggered, meaning half of the Committee is renewed every two years to ensure continuity.</p>
        </div>
      ),
    },
    {
      id: 5,
      question: "When and where are the 2026 elections taking place, and what is being decided?",
      answer: (
        <div className="space-y-4">
          <p>The elections will take place:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>9 to 11 June 2026</li>
            <li>At the United Nations Headquarters in New York</li>
          </ul>
          <p>Nine of the 18 Committee seats will be filled for the 2027–2030 term.</p>
        </div>
      ),
    },
    {
      id: 6,
      question: "How are Committee members elected?",
      answer: (
        <div className="space-y-4">
          <p>Elections take place during the Conference of States Parties to the Convention.</p>
          <p>Key elements of the process:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Only countries that ratified the Convention can vote</li>
            <li>Each country has one vote</li>
            <li>Voting is by secret ballot</li>
            <li>States vote for up to the number of available seats</li>
          </ul>
          <p>To be elected, a candidate must:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Receive an absolute majority of votes</li>
            <li>Be among the top-ranked candidates</li>
          </ul>
          <p>If not all seats are filled, additional rounds of voting are held.</p>
        </div>
      ),
    },
    {
      id: 7,
      question: "What is the Conference of States Parties?",
      answer: (
        <div className="space-y-4">
          <p>It is the annual meeting of all countries that have ratified the Convention.</p>
          <p>It serves two main purposes:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Discussing implementation of disability rights globally</li>
            <li>Electing Committee members (every two years)</li>
          </ul>
          <p>Unlike most treaties, this Conference meets regularly, not only for elections.</p>
        </div>
      ),
    },
    {
      id: 8,
      question: "Why do regional and gender balance matter in elections?",
      answer: (
        <div className="space-y-4">
          <p>There are no strict quotas, but States are expected to consider:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Geographical representation</li>
            <li>Gender balance</li>
            <li>Diversity of expertise</li>
          </ul>
          <p>Currently, there is no member from Eastern Europe, which makes regional representation a key issue in the 2026 elections.</p>
        </div>
      ),
    },
    {
      id: 9,
      question: "How many candidates are running in 2026?",
      answer: (
        <div className="space-y-4">
          <p>There are 17 candidates competing for 9 seats.</p>
          <p>This means:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>The election is competitive</li>
            <li>Not all candidates will be elected</li>
            <li>Multiple voting rounds are likely</li>
          </ul>
        </div>
      ),
    },
    {
      id: 10,
      question: "What role do governments and diplomats play in the elections?",
      answer: (
        <div className="space-y-4">
          <p>Governments play a decisive role:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>They nominate candidates</li>
            <li>Their Permanent Missions vote in New York</li>
            <li>They engage in consultations and negotiations before voting</li>
          </ul>
          <p>In practice, elections involve both formal voting and informal diplomatic engagement.</p>
        </div>
      ),
    },
    {
      id: 11,
      question: "Can civil society or individuals influence the elections?",
      answer: (
        <div className="space-y-4">
          <p>They cannot vote, but they can influence outcomes by:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Engaging with governments</li>
            <li>Sharing expertise and assessments of candidates</li>
            <li>Advocating for diversity, independence, and competence</li>
          </ul>
          <p>Civil society plays an indirect but important role.</p>
        </div>
      ),
    },
    {
      id: 12,
      question: "What happens if there is no clear result in voting?",
      answer: (
        <div className="space-y-4">
          <p>If not enough candidates reach the required majority:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Additional rounds of voting are held</li>
            <li>Sometimes with a reduced list of candidates</li>
          </ul>
          <p>This continues until all seats are filled.</p>
        </div>
      ),
    },
    {
      id: 13,
      question: "Where does the Committee work and how often does it meet?",
      answer: (
        <div className="space-y-4">
          <p>The Committee usually meets in Geneva and holds at least two sessions per year.</p>
          <p>Its work continues throughout the year through:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Sessions</li>
            <li>Working groups</li>
            <li>Engagement with States and stakeholders</li>
          </ul>
        </div>
      ),
    },
    {
      id: 14,
      question: "Why do these elections matter in real life?",
      answer: (
        <div className="space-y-4">
          <p>The Committee’s decisions influence:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>National laws and policies</li>
            <li>Court cases and legal interpretations</li>
            <li>International standards on disability rights</li>
          </ul>
          <p>Its recommendations affect how rights are implemented in practice, not just on paper.</p>
        </div>
      ),
    },
    {
      id: 15,
      question: "What is often misunderstood about these elections?",
      answer: (
        <div className="space-y-4">
          <p>Three common misconceptions:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>It is not a political body representing countries</li>
            <li>It is not symbolic, its recommendations have real impact</li>
            <li>Elections are not purely formal, they involve strategy, diplomacy, and priorities</li>
          </ul>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-surface pb-32">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              Transparency & Dialogue
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Questions &<br />Answers
            </h1>
            <p className="text-lg sm:text-xl text-on-primary/80 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-medium">
              A focus on clarity and transparency. Explore common inquiries regarding the UN CRPD mission and the 2026 elections.
            </p>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <MessageCircleQuestion size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Q&A Section */}
      <section className="max-w-4xl mx-auto px-6 mb-32">
        <h2 className="sr-only">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-surface-container-low rounded-xl overflow-hidden group border border-outline-variant">
              <button
                id={`faq-question-${faq.id}`}
                aria-expanded={expandedId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full text-left px-8 py-6 flex justify-between items-center hover:bg-surface-container-high focus:bg-surface-container-high transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset"
                onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
              >
                <span className="text-lg font-bold text-primary">{faq.question}</span>
                <div className={`${expandedId === faq.id ? "rotate-180" : ""} transition-transform duration-200`}>
                  <ChevronDown className="text-primary" size={24} aria-hidden="true" strokeWidth={2} />
                </div>
              </button>
              {expandedId === faq.id && (
                <div 
                  id={`faq-answer-${faq.id}`} 
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                  className="px-8 pb-8 text-on-surface-variant leading-relaxed"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
