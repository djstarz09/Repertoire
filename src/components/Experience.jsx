
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Award,
  Sparkles,
  BrainCircuit,
  ExternalLink,
  Store,
  Code2
} from "lucide-react";

import { Reveal, SectionHeading, TiltCard } from "./Ui";

// ---------------- EXPERIENCE DATA ----------------

const experiences = [
  {
    role: "AI & ML Intern",
    company: "Aenexz Tech Private Limited",
    period: "Mar 5 – Jun 5, 2026",
    type: "Internship",
    icon: BrainCircuit,
    description:
      "Developed a telecom customer churn prediction solution using machine learning and customer usage data.",
    achievements: [
      "Performed data preprocessing, exploratory data analysis and feature engineering.",
      "Trained and evaluated Logistic Regression, Decision Tree, Random Forest, SVM and KNN models.",
      "Used Accuracy and ROC-AUC to compare model performance.",
      "Applied RFE, SHAP and Partial Dependence Plots for feature analysis and model interpretability."
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Machine Learning",
      "SHAP",
      "RFE"
    ],
    certificate: "/certificates/Aenexz Intern.pdf"
  },

  {
    role: "GenAI Job Simulation",
    company: "BCG X",
    period: "Feb – Mar 2026",
    type: "Virtual Experience",
    icon: Sparkles,
    description:
      "Completed a Generative AI-focused financial technology simulation, developing an AI-powered financial chatbot.",
    achievements: [
      "Performed data extraction and initial analysis.",
      "Worked on assigned business requirements for a financial technology use case.",
      "Developed an AI-powered financial chatbot as part of the simulation."
    ],
    technologies: [
      "Generative AI",
      "Python",
      "Data Analysis",
      "AI Chatbots"
    ],
    certificate: "/certificates/BCG X.pdf",
    certificateLabel: "View BCG X Certificate"
  },

  {
    role: "Machine Learning Intern",
    company: "Edunet Foundation",
    period: "Nov – Dec 2024",
    type: "Internship",
    icon: BrainCircuit,
    description:
      "Built an email spam detection application using Python, Flask and supervised machine learning, achieving 95% classification accuracy.",
    achievements: [
      "Performed data preprocessing and feature engineering.",
      "Trained, tested, debugged and evaluated machine learning models.",
      "Used Git and GitHub for version control and collaborated with team members."
    ],
    technologies: [
      "Python",
      "Flask",
      "Machine Learning",
      "NLP",
      "Git",
      "GitHub"
    ],
    certificate: "/certificates/Edunet.pdf",
    certificateLabel: "View TechSaksham Certificate"
  }
];

// ---------------- CERTIFICATIONS DATA ----------------

const certifications = [
  {
    name: "Java 11",
    issuer: "Infosys Springboard",
    category: "Programming",
    icon: Code2,
    certificate: "/certificates/Java 11.pdf"
  },

  {
    name: "Machine Learning",
    issuer: "Simplilearn",
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    certificate: "/certificates/Simplilearn.pdf"
  },

  {
    name: "Python Essentials",
    issuer: "Cisco",
    category: "Programming",
    icon: Code2,
    certificate: "/certificates/Python Cisco.pdf"
  },

  {
    name: "AI Tools and ChatGPT Workshop",
    issuer: "Be10x",
    category: "Generative AI",
    icon: Sparkles,
    certificate: "/certificates/BE10x.pdf"
  },

  {
    name: "The Joy of Computing using Python",
    issuer: "NPTEL",
    category: "Python Programming",
    icon: Code2,
    certificate: "/certificates/Joy_of_Computing.pdf"
  }
];

// ---------------- EXPERIENCE COMPONENT ----------------

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-custom">

        {/* EXPERIENCE HEADING */}

        <SectionHeading
          eyebrow="04 / Experience"
          title="Learning through experience."
          description="From machine learning internships to Generative AI simulations, here's how I've applied my knowledge to practical challenges."
        />

        {/* INTERNSHIPS AND EXPERIENCE */}

        <div className="space-y-6">

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.company}>
                <TiltCard>
                  <article className="glass overflow-hidden rounded-3xl">
                    <div className="p-6 sm:p-8">

                      {/* Header */}

                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                        <div className="flex items-start gap-4">

                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-400">
                            <Icon size={23} />
                          </div>

                          <div>
                            <h3 className="text-xl font-bold text-white sm:text-2xl">
                              {item.role}
                            </h3>

                            <p className="mt-1 font-medium text-brand-400">
                              {item.company}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span>{item.period}</span>
                              <span>·</span>
                              <span>{item.type}</span>
                            </div>
                          </div>

                        </div>

                        <span className="w-fit rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-400">
                          Experience {index + 1}
                        </span>

                      </div>

                      {/* Description */}

                      <p className="mt-6 max-w-4xl text-sm leading-7 text-slate-400">
                        {item.description}
                      </p>

                      {/* Responsibilities */}

                      <div className="mt-6">

                        <h4 className="mb-4 text-sm font-semibold text-slate-200">
                          Key Contributions
                        </h4>

                        <ul className="grid gap-3 sm:grid-cols-2">

                          {item.achievements.map((achievement) => (
                            <li
                              key={achievement}
                              className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                            >
                              <span className="mt-1 text-brand-400">
                                <ArrowUpRight size={15} />
                              </span>

                              <span>{achievement}</span>
                            </li>
                          ))}

                        </ul>
                      </div>

                      {/* Technologies */}

                      <div className="mt-7">

                        <h4 className="mb-3 text-sm font-semibold text-slate-200">
                          Technologies & Skills
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Internship Certificate */}

                      {item.certificate && (
                        <div className="mt-7 border-t border-slate-800 pt-5">

                          <a
                            href={item.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-brand-500/30 bg-brand-500/10 px-4 py-2.5 text-sm font-semibold text-brand-400 transition hover:bg-brand-500/20"
                          >
                            <Award size={17} />

                            {item.certificateLabel || "View Internship Certificate"}

                            <ExternalLink size={14} />
                          </a>

                        </div>
                      )}

                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}

        </div>

        {/* CERTIFICATIONS SECTION */}

        <div className="mt-20">

          <SectionHeading
            eyebrow="05 / Certifications"
            title="Certifications & Learning."
            description="Continuously strengthening my technical foundation through structured learning and industry-recognized programs."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {certifications.map((cert) => {
              const Icon = cert.icon;

              return (
                <Reveal key={cert.name}>
                  <article className="glass flex h-full flex-col rounded-2xl border border-slate-800/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                      <Icon size={22} />
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-400">
                      {cert.category}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {cert.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {cert.issuer}
                    </p>

                    {/* View Certificate */}

                    <div className="mt-auto pt-6">

                      <a
                        href={cert.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition hover:text-brand-300"
                      >
                        <Award size={16} />
                        View Certificate
                        <ExternalLink size={14} />
                      </a>

                    </div>

                  </article>
                </Reveal>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}
