'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronDown, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
const resumeData = {
  basics: {
    name: "Utkarsh Vikram Singh",
    title: "MS CSE @ Penn State University | Ex-Amazon | Ex-STL",
    summary: "I am an MS in CS student at the University Park campus of Penn State University and a dynamic Software Engineer with 2 years of experience, having driven innovation at Amazon India. I am passionate about driving technological advancements and solving complex challenges in the field of software engineering.",
    location: "New York, USA"
  },
  achievements: [
    { metric: "20%", context: "YoY increase in customer footfall via UX/fault-tolerance improvements" },
    { metric: "500+", context: "Dashboards delivered to customers using homegrown tools" },
    { metric: "94%", context: "ML final accuracy score, exceeding initial 85% target" }
  ],
  experience: [
    {
      company: "Penn State University", role: "Teaching / Learning Assistant & Grader", dates: "Sept 2024 - Present",
      bullets: [
        "Architected scalable multimodal processing pipelines integrating vision-language models, structured prompting, and weightedscoring to deliver consistent, explainable automated assessments.",
        "Built Python based automation to classify and validate 50+ construction images per batch, achieving 85% agreement withexpert benchmarks while significantly accelerating evaluation throughput.",
        "Co-authored “Leveraging Multimodal AI for Salvage Assessment” (2025), translating research concepts into productionoriented decision support tooling for real world construction site evaluation workflows."
      ]
    },
    {
      company: "eClinicalWorks", role: "Software Engineer", dates: "June 2025 - Sept 2025",
      bullets: ["Developed backend services and RESTful APIs in Python to process 50M+ EMR records, enabling scalable and secureclinical data access for distributed care teams.",
        "Implemented a RAG enabled semantic search layer using Azure AI Search, refining indexing, ranking, and retrieval strategiesto ground LLM out uts and cut latency from 2 minutes to under 20 seconds.",
        "Optimized LLM prompt frameworks to enhance response accuracy and lower token consumption by 30%, automating 12+workflows and saving 15 engineering hours weekly.",
        "Partnered with product, analytics, and compliance teams to launch secure, production-ready data services aligned withhealthcare regulatory and scalability requirements."
      ]
    },
    {
      company: "Amazon", role: "Software Engineer", dates: "Oct 2023 - June 2024",
      bullets: [
        "Built a full-stack operations dashboard using ReactJS andSpring Boot, providing real time logistics visibility acrossdistributed fulfillment workflows.",
        "Orchestrated event-driven data pipelines with AWS Lambda,SQS, and SNS to stream DynamoDB and Redshift updates fornear-real-time analytics.",
        "Containerized Java microservices using Docker and deployed on Amazon ECS, supporting high volume transactionalworkloads with resilient scaling.",
        "Established CI/CD pipelines with automated testing and environment promotion, enabling predictable releases and acceleratingincident detection and resolution."
      ]
    },
    {
      company: "STL - Sterlite Technologies Limited", role: "Software Engineer", dates: "July 2022 - April 2023",
      bullets: [
        "Contributed to Web Development team focusing on vulnerability assessment, bug fixes, and feature development in Balco Medical Hospital Website.",
        "Developed secure RESTful APIs using Spring Boot and Node.js with MongoDB, enabling fault-tolerant transactions, auditready data exchange, and stable integrations across distributed enterprise applications.",
        "Delivered better UX and fault tolerance, increasing customer footfall by 20% YoY.",
        "Mentored new intern through Sterlite Trainee Program and assisted in .Net and microservices issues.",
        "Established CI/CD pipelines with automated testing and environment promotion, enabling predictable releases and acceleratingincident detection and resolution.",
        "Engineered a scalable appointment management platform with Angular frontend and backend orchestration, streamliningscheduling workflows and reducing average booking completion time by 50%."
      ]
    },
    {
      company: "HighRadius", role: "Full-stack Developer", dates: "Jan 2021 - May 2022",
      bullets: [
        "Participated in daily product development of front-end tools and Data Analysis activities in Fintech.",
        "Developed user-friendly tools using HTML, CSS, React, SQL, and Snowflake.",
        "Developed a responsive financial analytics application using ReactJS and Node.js, enabling real time exploration of enterprisetransaction data and supporting faster business insights.",
        "Optimized complex legacy SQL and migrated reporting workloads to Snowflake, reducing query execution time andaccelerating large-scale financial analysis cycles.",
        "Delivered 500+ Dashboards to customers using homegrown Data visualization tools like Plotter."
      ]
    },
    {
      company: "Verzeo", role: "Internship Trainee", dates: "June 2020 - Aug 2020",
      bullets: [
        "Spearheaded team of 6 interns, focused on extracting insights and patterns from used car listings.",
        "Measured efficiency enhancements: reduced model training time by 30%, CPU utilization by 25%, optimized memory by 20%.",
        "Oversaw training/fine-tuning, resulting in a 94% accuracy score, exceeding 85% target."
      ]
    }
  ],
  projects: [
    {
      title: "CodeSphere – AI Assisted Real-Time Coding Environment",
      bullets: [
        "Developed a real time collaborative coding platform using WebSockets and event driven architecture, enabling multi-user editing with low latency synchronization and AI-assisted suggestions that significantly accelerated debugging workflows.",
        "Integrated Gemini Pro AI to deliver contextual code hints improving solution turnaround time by 30%."
      ]
    },
    {
      title: "Dynamic Memory Allocator in C",
      bullets: [
        "Implemented a 64-bit custom memory allocator with optimized coalescing and alignment strategies, passing rigorous stress tests while improving allocation throughput and ensuring reliable heap integrity validation.",
        "Constructed a heap checker detecting free-list corruption, uncoalesced blocks, and invalid pointers to prevent memory errors.",
        "Tuned block layout and coalescing strategies, improving allocator throughput by 30% under benchmark workloads."
      ]
    },
    {
      title: "Distributed File System",
      bullets: [
        "Designing a distributed file system in Go using gRPC where files are striped across multiple storage servers, with a metadata server coordinating read/write locks for sequential consistency.",
        "Implementing a client-side LRU write-back cache with block-level invalidation, minimizing redundant network I/O across concurrent clients"
      ]
    },
    {
      title: "AI4Science: Fine-tuning LLMs for scientific Q&A",
      bullets: [
        "Curated a 3.2k scientific Q&A dataset from arXiv by extracting problem–approach pairs using LLaMA-3.2-3B prompting.",
        "Fine-tuned Gemma and LLaMA with Hugging Face using SFT/LoRA/QLoRA, selecting LLaMA + SFT as the strongest setup."
      ]
    }
  ],
  education: [
    { inst: "Penn State University", degree: "MS, Computer Science", dates: "Aug 2024 - May 2026" },
    { inst: "KIIT university, bhubneshwar", degree: "BTech, Computer Science", dates: "July 2018 - May 2022" }
  ],
  skills: ["Python","Java","C","C++","JavaScript", "Express.js", "MongoDB", "Node.js", "ReactJs","Angular","WebSockets","Responsive UI Design", "CSS", "BootStrap", "HTML", ".Net", "SQL", "Snowflake","REST APIs","Microservices","Event-Driven Architecture","AWS (Lambda, ECS, S3, SQS, SNS, CloudWatch)","Azure","MongoDB","MySQL","DynamoDB","Amazon Redshift","Docker","Git","GitHub Actions","Airflow","Automated Build & Release Pipelines","Linux Systems Development","Memory Management","Debugging","Performance Optimization","Multimodal Pipelines","Prompt Engineering","Model Evaluation Workflows","AI-Assisted Development"
  ],
  certs: ["Microsoft Certified: Azure Fundamentals (x2)", "Google- Fundamentals of data Everywhere"]
};

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0f]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-6"
        >
          UV
        </motion.div>
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: "100%" }} 
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative selection:bg-blue-500/30">
      <main className="max-w-5xl mx-auto px-6 pt-24 pb-32 space-y-32">
        
        {/* HERO SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 pt-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            {resumeData.basics.name}
          </h1>
          <h2 className="text-xl md:text-3xl text-blue-300/80 font-medium">
            {resumeData.basics.title}
          </h2>
          <p className="max-w-2xl text-lg text-slate-400 leading-relaxed">
            {resumeData.basics.summary}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={() => document.getElementById('experience')?.scrollIntoView()} className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-slate-200 transition-colors">
              View Experience
            </button>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-colors backdrop-blur-md flex items-center gap-2 border border-white/5"
            >
              <Download size={18} /> Resume
            </a>
          </div>
        </motion.section>

        {/* TOP IMPACT STRIP */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {resumeData.achievements.map((ach, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors group">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2 group-hover:scale-105 transition-transform origin-left">
                {ach.metric}
              </div>
              <p className="text-sm text-slate-400">{ach.context}</p>
            </div>
          ))}
        </motion.section>

        {/* EXPERIENCE TIMELINE */}
        <section id="experience" className="space-y-12">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Briefcase className="text-blue-400" />
            <h3 className="text-3xl font-bold text-white">Experience</h3>
          </div>
          <div className="space-y-6">
            {resumeData.experience.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </section>
        {/* PROJECTS SECTION */}
        <section id="projects" className="space-y-12">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Code className="text-emerald-400" />
            <h3 className="text-3xl font-bold text-white">Projects</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.projects.map((proj, i) => (
              <ProjectCard key={i} project={proj} />
            ))}
          </div>
        </section>
        {/* EDUCATION & CERTS */}
        <section className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <GraduationCap className="text-emerald-400" />
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="space-y-1">
                <h4 className="text-lg font-semibold text-white">{edu.inst}</h4>
                <p className="text-blue-300/80">{edu.degree}</p>
                <p className="text-sm text-slate-500">{edu.dates}</p>
              </div>
            ))}
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Award className="text-purple-400" />
              <h3 className="text-2xl font-bold text-white">Certifications & Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {resumeData.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-slate-300">
                  {skill}
                </span>
              ))}
            </div>
            <ul className="space-y-3 text-sm text-slate-400 list-disc list-inside">
              {resumeData.certs.map((cert, i) => <li key={i}>{cert}</li>)}
            </ul>
          </div>
        </section>

      </main>
    </div>
  );
}

function ExperienceCard({ exp, index }: { exp: any, index: number }) {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 overflow-hidden"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex flex-col md:flex-row md:items-center justify-between text-left gap-4 hover:bg-white/[0.02] transition-colors"
      >
        <div>
          <h4 className="text-xl font-bold text-white">{exp.role}</h4>
          <div className="text-slate-400 mt-1">{exp.company} <span className="mx-2 text-slate-600">•</span> {exp.dates}</div>
        </div>
        <ChevronDown className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6"
          >
            <ul className="space-y-3 pt-4 border-t border-white/5 text-slate-300 text-sm leading-relaxed">
              {exp.bullets.map((b: string, i: number) => (
                <li key={i} className="flex gap-3">
                  <span className="text-blue-500 mt-1">▹</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
function ProjectCard({ project }: { project: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-6 hover:bg-white/[0.12] transition-colors group flex flex-col h-full"
    >
      <h4 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
        {project.title}
      </h4>
      <ul className="space-y-3 border-t border-white/5 pt-4 text-slate-300 text-sm leading-relaxed flex-grow">
        {project.bullets.map((b: string, i: number) => (
          <li key={i} className="flex gap-3">
            <span className="text-emerald-500 mt-1">▹</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}