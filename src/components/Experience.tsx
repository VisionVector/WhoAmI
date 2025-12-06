const experiences = [
  {
    title: "Staff AI/ML Engineer",
    company: "Sunrun",
    period: "2024 - Present",
    description:
      "Led end-to-end design and deployment of large-scale ML systems for solar forecasting, customer load prediction, and operational optimization across Sunrun’s national platform. Built high-volume data pipelines, production ML services, and hybrid real-time feature stores.",
    achievements: [
      "Designed ML architectures improving forecast accuracy by 20%+",
      "Built Python/Spark/Airflow pipelines for sub-hour latency processing",
      "Developed and deployed GBDT, time-series, and transformer models",
      "Created Go/Python microservices exposing low-latency inference APIs on Kubernetes",
      "Architected unified feature store combining batch + streaming features",
      "Improved ML observability using Prometheus, Grafana, and OpenTelemetry",
      "Led cross-functional technical reviews and mentored junior engineers",
    ],
  },
  {
    title: "Software Engineer",
    company: "Rutter",
    period: "2022 - 2024",
    description:
      "Developed backend systems and ML-powered entity matching for unified data ingestion across third-party platforms. Improved high-volume API sync, resilience, and data normalization.",
    achievements: [
      "Built Python/Node.js backends for multi-source data ingestion",
      "Implemented ML algorithms for cross-platform entity matching",
      "Transformed unstructured data into analytics-ready features",
      "Optimized batching, caching, and rate-limits reducing API latency",
      "Strengthened system resilience during burst traffic conditions",
      "Designed scalable integration patterns for new data sources",
    ],
  },
  {
    title: "Quantitative Software Engineer",
    company: "Two Sigma",
    period: "2019 - 2022",
    description:
      "Developed high-performance numerical and time-series processing systems supporting quantitative research. Built distributed pipelines and accelerated simulation engines.",
    achievements: [
      "Enhanced time-series pipelines using Python, C++, and distributed systems",
      "Developed numerical routines for stochastic simulations & matrix factorizations",
      "Vectorized core backtesting engine component to reduce runtime by 50%+",
      "Built framework enabling rapid experimentation of model variants",
    ],
  },
  {
    title: "Teaching Assistant — Algorithms",
    company: "Brown University",
    period: "2018 - 2022",
    description:
      "Led discussions, evaluated assignments, and supported students in mastering core algorithmic theory and complexity analysis.",
    achievements: [
      "Led weekly discussions exploring algorithm design and validation",
      "Evaluated assignments and provided correctness-focused feedback",
      "Supported students through office hours and problem-solving guidance",
    ],
  },
  {
    title: "Software Engineering Intern",
    company: "Facebook (Meta)",
    period: "2018",
    description:
      "Intern on the FBLearner team building ML abstractions and on-device inference optimizations for the ML training and deployment pipeline.",
    achievements: [
      "Optimized on-device data flow in Objective-C to reduce CPU usage",
      "Used code-generation to reduce repetitive ML framework code",
      "Unified ML functionality into a single API for production models",
      "Integrated new feature transforms into FBLearner Flow pipelines",
      "Developed cross-platform deterministic testing methods",
    ],
  },
  {
    title: "Backend Engineer",
    company: "Stealth Startup",
    period: "2016 - 2018",
    description:
      "Built backend systems and ML capabilities for real-time classification features using Python, Celery, and TensorFlow.",
    achievements: [
      "Developed pipelines using Python, Celery, RabbitMQ, and PostgreSQL",
      "Created real-time website classification capabilities",
      "Built ML-based language models for improved user interaction",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-[#2a2a2a]"></div>

          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className={`relative pl-8 md:pl-0 pb-12 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:text-left"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-[#0a0a0a]"></div>

              <div
                className={`p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl hover:border-blue-600/50 transition-all ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}
              >
                <span className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600/30 rounded-full text-xs text-blue-400 mb-3">
                  {exp.period}
                </span>
                <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                <p className="text-blue-400 mb-3">{exp.company}</p>
                <p className="text-[#a1a1aa] text-sm mb-4 leading-relaxed">
                  {exp.description}
                </p>
                <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  {exp.achievements.map((achievement) => (
                    <li key={achievement} className="text-sm text-[#a1a1aa] flex items-center gap-2 md:justify-start">
                      <span className="text-green-400">✓</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

