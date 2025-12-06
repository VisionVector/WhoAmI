const skillCategories = [
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: ["Python", "Go", "Node.js", "Java", "REST APIs", "GraphQL", "gRPC", "Microservices"],
  },
  {
    title: "AI & Machine Learning",
    icon: "🧠",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "OpenAI API", "Hugging Face", "NLP", "Computer Vision"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Pinecone", "Cassandra", "Neo4j", "DynamoDB"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions", "ArgoCD"],
  },
  {
    title: "Data Engineering",
    icon: "📊",
    skills: ["Apache Kafka", "Apache Spark", "Airflow", "dbt", "ETL Pipelines", "Data Modeling", "SQL", "Pandas"],
  },
  {
    title: "Architecture & Tools",
    icon: "🏗️",
    skills: ["System Design", "Event-Driven", "CQRS", "Domain-Driven Design", "Git", "Linux", "Nginx", "RabbitMQ"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="text-[#a1a1aa] mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit for building scalable backend systems and intelligent AI solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl hover:border-blue-600/50 transition-all group"
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#0f0f0f] border border-[#2a2a2a] rounded-full text-xs text-[#a1a1aa] hover:text-white hover:border-blue-600/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

