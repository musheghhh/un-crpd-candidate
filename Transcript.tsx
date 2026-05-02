import { FileText, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Transcript() {
  return (
    <div className="bg-surface min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary font-bold mb-12 hover:underline">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <header className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <FileText size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">Campaign Video Transcript</h1>
          </div>
          <p className="text-xl text-on-surface-variant font-medium">Full text version of the campaign vision video for Mushegh Hovsepyan.</p>
        </header>

        <div className="bg-white p-8 md:p-12 rounded-2xl border border-outline-variant/30 shadow-sm space-y-10 text-on-surface leading-relaxed text-lg">
          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:00:00</span>
            <p>
              I belong to a generation of advocates whose work began after the adoption of the Convention on the Rights of Persons with Disabilities and has been shaped by its human rights framework. My name is Mushegh Hovsepyan, and I'm honored to be nominated as Armenia's first candidate for the United Nations Committee on the Rights of Persons with Disabilities. From legal reform and monitoring to strategic litigation, my work over the past decade has focused on advancing the implementation of the Convention. I also bring lived experience as a person with disabilities, which informs my understanding of the invisible barriers often built into bureaucratic systems.
            </p>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:00:35</span>
            <p>
              If elected to the Committee, I would focus on four priorities.
            </p>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:00:39</span>
            <div>
              <p className="font-bold text-primary mb-2">Priority 1: Proactive Engagement</p>
              <p>
                First, strengthening proactive engagement with organizations of persons with disabilities. I know from experience how difficult it can be for grassroots organizations to access international mechanisms. If we want to understand realities on the ground, the Committee should actively seek voices, not only wait for submissions.
              </p>
            </div>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:00:57</span>
            <div>
              <p className="font-bold text-primary mb-2">Priority 2: Developing Standards</p>
              <p>
                Second, developing stronger guidance on underexplored articles of the Convention, including those related to integrity of the person, liberty of movement and nationality, and privacy, particularly as digital governance systems and artificial intelligence increasingly shape public services and decision-making.
              </p>
            </div>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:01:16</span>
            <div>
              <p className="font-bold text-primary mb-2">Priority 3: UN System Coherence</p>
              <p>
                Third, strengthening coherence between CRPD Committee and the broader United Nations system, including UN agencies. Stronger coordination can help ensure that the Convention's principles are reflected consistently across UN programmes.
              </p>
            </div>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:01:30</span>
            <div>
              <p className="font-bold text-primary mb-2">Priority 4: Intersectional Analysis</p>
              <p>
                And fourth, deepening intersectional analysis, ensuring that the experiences of persons with disabilities who are also refugees, displaced persons, indigenous persons, or older persons are reflected in the Committee's work.
              </p>
            </div>
          </section>

          <section className="flex gap-6 flex-col md:flex-row">
            <span className="text-secondary font-bold tabular-nums shrink-0">0:01:42</span>
            <p>
              If entrusted with this responsibility, I will serve guided by the text, object, and purpose of the Convention, with independence, expertise, and a spirit of constructive cooperation with States, civil society, and organizations of persons with disabilities worldwide. Thank you.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
