import { motion } from "framer-motion";
import { Download, Briefcase, GraduationCap, Award } from "lucide-react";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";

const experiences = [
  // {
  //   title: "Senior Full-Stack Developer",
  //   company: "Tech Corp Inc.",
  //   period: "2022 - Present",
  //   description: "Leading development of enterprise applications, mentoring junior developers, and architecting scalable solutions.",
  //   icon: Briefcase,
  //   color: "#a855f7",
  // },
  // {
  //   title: "Full-Stack Developer",
  //   company: "StartUp Labs",
  //   period: "2020 - 2022",
  //   description: "Built and maintained multiple web applications using React and Node.js. Implemented CI/CD pipelines.",
  //   icon: Briefcase,
  //   color: "#3b82f6",
  // },
  {
    title: "Web Developer - Intern",
    company: "Hashnate",
    period: "2024",
    description: "Developed responsive websites and web applications for various clients. Learned best practices in agile development.",
    icon: Briefcase,
    color: "#ec4899",
  },
];

const education = [
  {
    title: "HNDIT - Higher National Diploma in Information Technology",
    company: "SLIATE",
    period: "2020 - 2023",
    description: "Specialized in Software Engineering.",
    icon: GraduationCap,
    color: "#06b6d4",
  },
  {
    title: "Bachelor's in Software Engineering",
    company: "Cardiff Metropolitan University",
    period: "2024 - 2025",
    description: "Specialized in Software Engineering.",
    icon: GraduationCap,
    color: "#10b981",
  },
];

const certifications = [
  "Digital Marketing Certified ",
];

const TimelineItem = ({ 
  item, 
  index, 
  isLast 
}: { 
  item: typeof experiences[0]; 
  index: number; 
  isLast: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15 }}
    className="relative pl-8 pb-8"
  >
    {/* Timeline line */}
    {!isLast && (
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: "100%" }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15, duration: 0.5 }}
        className="absolute left-[11px] top-8 w-0.5 bg-gradient-to-b from-primary to-secondary"
      />
    )}
    
    {/* Timeline dot */}
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, type: "spring" }}
      className="absolute left-0 top-2 w-6 h-6 rounded-full flex items-center justify-center neon-glow"
      style={{ background: item.color }}
    >
      <item.icon size={12} className="text-background" />
    </motion.div>

    {/* Content card */}
    <motion.div
      whileHover={{ scale: 1.02, x: 10 }}
      className="glass p-6 rounded-xl card-hover"
    >
      <span 
        className="text-sm font-medium px-3 py-1 rounded-full"
        style={{ background: `${item.color}20`, color: item.color }}
      >
        {item.period}
      </span>
      <h3 className="text-xl font-bold mt-3 mb-1">{item.title}</h3>
      <p className="text-primary font-medium mb-2">
        {item.company}
      </p>
      <p className="text-muted-foreground text-sm">{item.description}</p>
    </motion.div>
  </motion.div>
);

const Resume = () => {
  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <GradientBlurs variant="about" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">My Resume</h1>
          <p className="section-subheading mx-auto mb-8">
            A timeline of my professional journey and achievements
          </p>
          
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-neon inline-flex items-center gap-2"
          >
             <a
                href="https://drive.google.com/file/d/1B5GYYZE0UmyrBxt4swqySwmvlu5OSmib/view?usp=drive_link"
                className="btn-outline-neon flex items-center gap-2"
              >
                <Download size={20} />
                Download Full Resume
             </a>
          </motion.a>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience */}
          <AnimatedSection>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Briefcase className="text-primary" />
              Work Experience
            </h2>
            <div>
              {experiences.map((exp, index) => (
                <TimelineItem
                  key={exp.title}
                  item={exp}
                  index={index}
                  isLast={index === experiences.length - 1}
                />
              ))}
            </div>
          </AnimatedSection>

          {/* Education */}
          <AnimatedSection delay={0.2}>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <GraduationCap className="text-secondary" />
              Education
            </h2>
            <div className="mb-12">
              {education.map((edu, index) => (
                <TimelineItem
                  key={edu.title}
                  item={edu}
                  index={index}
                  isLast={index === education.length - 1}
                />
              ))}
            </div>

            {/* Certifications */}
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Award className="text-accent" />
              Certifications
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="glass p-4 rounded-lg flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm">{cert}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Resume;
