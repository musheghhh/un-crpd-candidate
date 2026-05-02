import { Eye, MapPin, Phone, Mail, Globe, Languages, Users, Briefcase, School, Trophy, Library, Gavel, Landmark, ScrollText, ExternalLink, Download } from "lucide-react";
import { Link } from "react-router-dom";

export default function CV() {
  const experiences = [
    { title: "Social Inclusion Expert", org: "UNDP", period: "2026 Jan — Present", current: true },
    { title: "Reference Group Member", org: "SOCIEUX+", period: "2025 Jul — 2026 Feb" },
    { title: "Country Expert", org: "EPRD", period: "2025 Jul — 2025 Nov" },
    { title: "Researcher", org: "GOPA PACE", period: "2024 Dec — 2025 Apr" },
    { title: "Human Rights Expert", org: "ECORYS", period: "2024 Dec — 2025 Apr" },
    { title: "Chairperson", org: "Coalition for Inclusive Legal Reforms", period: "2021 Nov — 2023 Jul" },
    { title: "Disability Policy Expert", org: "CIVITTA", period: "2022 Aug — 2022 Oct" },
    { title: "Self-Advocacy & Disability Rights Specialist", org: "Open Society Foundations-Armenia / LADC", period: "2021 Jun — 2022 Jun" },
    { title: "National Expert", org: "UNDP", period: "2021 Aug — 2021 Oct" },
    { title: "Assistant to the Minister", org: "Ministry of Labor and Social Affairs (MLSA)", period: "2019 Jan — 2020 Nov" },
    { title: "President", org: "Disability-Inclusive Development NGO", period: "2018 — 2019" },
  ];

  const education = [
    { degree: "Master of Laws (LL.M.)", school: "Eurasia International University", period: "2025 — 2026", icon: Gavel },
    { degree: "Master of Public Administration", school: "ISEC NAS RA", period: "2017 — 2019", icon: Landmark },
    { degree: "Bachelor of Journalism", school: "Yerevan State University", period: "2013 — 2017", icon: ScrollText },
  ];

  return (
    <div className="bg-surface pb-32">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 mb-12 sm:mb-16 pt-8 sm:pt-16">
        <div className="relative overflow-hidden bg-primary p-8 sm:p-12 md:p-20 rounded-xl text-on-primary">
          <div className="relative z-10">
            <span className="inline-block bg-white/10 text-on-primary text-[10px] sm:text-xs font-bold tracking-widest px-3 py-1 mb-4 sm:mb-6 rounded-sm uppercase">
              Disability Rights Advocate
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              Professional<br />Curriculum Vitae
            </h1>
            <div className="w-16 sm:w-24 h-1 bg-secondary rounded-full"></div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none flex items-center justify-center">
            <ScrollText size={400} className="text-white translate-x-20" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* Download Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16 sm:mb-20 flex flex-col md:flex-row justify-between items-center bg-surface-container-low p-6 sm:p-8 rounded-xl gap-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-headline font-bold text-neutral-900 mb-2">Academic & Professional Record</h2>
          <p className="text-neutral-700 max-w-xl text-sm sm:text-base">Comprehensive documentation of advocacy, legal reform, and international disability rights monitoring from 2013 to Present.</p>
        </div>
        <a
          aria-label="View Full CV"
          className="w-full md:w-auto flex items-center justify-center gap-3 border-2 border-black text-black px-8 py-4 rounded-md font-bold tracking-wide hover:bg-black hover:text-white transition-all focus:ring-4 focus:ring-black/20 focus:outline-none"
          href="https://docs.google.com/document/d/1B2ZeainnaYmIBTZ2ri40A7i9t7jSuHLHAszZC0BeSSI/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Eye size={20} aria-hidden="true" strokeWidth={2} />
          View Full CV
        </a>
      </section>

      {/* CV Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm border border-outline-variant/20">
            <div className="relative group">
              <div aria-hidden="true" className="absolute -top-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="relative z-10 w-full max-w-[240px] sm:max-w-[300px] mx-auto aspect-[4/5] bg-surface rounded-3xl mb-6 sm:mb-8 overflow-hidden border-4 border-white shadow-md transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  alt="Mushegh Hovsepyan"
                  className="w-full h-full object-cover object-center transition-all duration-500 saturate-125"
                  src="/Portrait_CV.png"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-neutral-900 mb-2">Mushegh Hovsepyan</h3>
            <p className="text-black font-semibold mb-6 text-xs sm:text-sm tracking-wider uppercase">Disability Rights Advocate</p>
            <div className="space-y-4 text-sm text-neutral-700">
              <div className="flex items-center gap-3">
                <MapPin className="text-primary" size={18} aria-hidden="true" strokeWidth={2} />
                Yerevan, Armenia
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-primary" size={18} aria-hidden="true" strokeWidth={2} />
                +374 93 04 82 62
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-primary" size={18} aria-hidden="true" strokeWidth={2} />
                mushegh@dra.am
              </div>
              <div className="flex items-center gap-3">
                <Globe className="text-primary" size={18} aria-hidden="true" strokeWidth={2} />
                <a href="https://www.dra.am" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors focus:underline">www.dra.am</a>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="bg-primary p-6 sm:p-8 rounded-xl text-on-primary">
            <h3 className="font-headline text-xl font-bold mb-8 flex items-center gap-2">
              <Languages size={20} aria-hidden="true" strokeWidth={2} />
              Languages
            </h3>
            <div className="space-y-6">
              {[
                { name: "Armenian", level: "Native", p: 100 },
                { name: "English", level: "Full professional", p: 95 },
                { name: "Russian", level: "Working", p: 85 },
                { name: "ASL", level: "Beginner", p: 30 },
              ].map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-[10px] sm:text-xs tracking-tighter opacity-70">{lang.level}</span>
                  </div>
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${lang.p}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Memberships */}
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-xl">
            <h3 className="font-headline text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Users size={20} aria-hidden="true" strokeWidth={2} />
              Memberships
            </h3>
            <ul className="space-y-4 text-sm text-neutral-700">
              <li className="flex gap-2"><span className="text-primary shrink-0 text-lg leading-none">•</span> <span>WHO/Europe TAG on Disability and Health</span></li>
              <li className="flex gap-2"><span className="text-primary shrink-0 text-lg leading-none">•</span> <span>Civil Society Coordination Mechanism Steering Committee</span></li>
              <li className="flex gap-2"><span className="text-primary shrink-0 text-lg leading-none">•</span> <span>Observation Group in Care Institutions (2021-2024)</span></li>
              <li className="flex gap-2"><span className="text-primary shrink-0 text-lg leading-none">•</span> <span>Global Youth Advisory Council for Youth Excel (2022-2023)</span></li>
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-8 space-y-12 sm:space-y-16">
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-secondary-container text-secondary rounded-full">
                <Briefcase size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-neutral-900">Work Experience</h3>
            </div>

            {/* Current Role */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border-l-4 border-secondary mb-10 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                <div>
                  <h4 className="text-xl font-bold text-neutral-900">President</h4>
                  <p className="text-neutral-800 font-semibold">"Disability Rights Agenda" NGO</p>
                </div>
                <span className="bg-primary/5 px-3 py-1 rounded text-[10px] sm:text-xs font-bold text-primary border border-primary/10">2021 Mar — Present</span>
              </div>
              <p className="text-on-surface-variant leading-relaxed text-sm">
                Leading strategic advocacy and policy development to advance the rights of persons with disabilities in Armenia.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-10 border-l-2 border-surface-container-highest ml-3 sm:ml-6 pl-6 sm:pl-10 relative">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative">
                  <div className={`absolute -left-[31px] sm:-left-[53px] top-1 w-4 h-4 sm:w-6 sm:h-6 ${idx === 0 ? "bg-primary" : "bg-surface-container-highest"} rounded-full border-2 sm:border-4 border-surface`}></div>
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-1 gap-1">
                    <h4 className="font-bold text-neutral-900 text-sm sm:text-base">{exp.title}</h4>
                    <span className="text-[10px] sm:text-xs font-medium text-neutral-600 bg-surface-container-low px-2 py-0.5 rounded whitespace-nowrap">{exp.period}</span>
                  </div>
                  <p className="text-neutral-800 text-xs sm:text-sm font-semibold mb-2">{exp.org}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-8 sm:mb-10">
              <div className="p-3 bg-secondary-fixed text-secondary rounded-full">
                <School size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-neutral-900">Education</h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {education.map((edu, idx) => (
                <div key={idx} className="group flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 rounded-xl bg-surface-container-low hover:bg-white transition-all shadow-sm">
                  <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-lg flex items-center justify-center shadow-sm border border-outline-variant/20">
                    <edu.icon className="text-primary w-7 h-7 sm:w-8 sm:h-8" size={32} aria-hidden="true" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors text-neutral-900">{edu.degree}</h4>
                    <p className="text-neutral-700 text-sm sm:text-base">{edu.school}</p>
                    <span className="text-[10px] sm:text-xs font-bold text-neutral-600 tracking-widest uppercase mt-1 block">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-8 sm:mb-10">
              <div className="p-3 bg-tertiary-fixed text-tertiary rounded-full">
                <Trophy size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-neutral-900">Courses & Conferences</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {["IVLP 2026", "EUVP 2024", "WEXFO 2023", "SI Leader Lab 2023", "SCP 2019", "IDLS Summer School 2018"].map((item, idx) => (
                <div key={idx} className="bg-surface-container-lowest p-3 sm:p-4 rounded-xl border border-surface-container text-center shadow-sm">
                  <span className="block text-primary font-bold text-sm sm:text-base">{item.split(' ').slice(0, -1).join(' ')}</span>
                  <span className="text-[10px] sm:text-xs text-neutral-600">{item.split(' ').pop()}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-8 sm:mb-10">
              <div className="p-3 bg-primary-fixed text-primary rounded-full">
                <Library size={24} className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" strokeWidth={2} />
              </div>
              <h3 className="font-headline text-2xl sm:text-3xl font-extrabold text-neutral-900">Research & Publications</h3>
            </div>
            <div className="space-y-4">
              <a 
                href="https://www.researchgate.net/profile/Mushegh-Hovsepyan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group block p-6 sm:p-8 bg-surface-container-lowest rounded-2xl border-2 border-outline-variant/30 hover:border-primary transition-all focus:ring-4 focus:ring-primary/10 focus:outline-none"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/5 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                      <Globe className="text-primary w-7 h-7 sm:w-8 sm:h-8" size={32} aria-hidden="true" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-neutral-900 mb-1">ResearchGate Profile</h4>
                      <p className="text-on-surface-variant text-xs sm:text-sm font-medium">Explore full-text publications, research projects, and academic contributions.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-bold text-[10px] sm:text-xs tracking-widest uppercase">
                    View Profile
                    <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" strokeWidth={2} />
                  </div>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
