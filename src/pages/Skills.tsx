import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";

const SkillIcon = ({ color }: { color: string }) => (
  <Float speed={4} rotationIntensity={1} floatIntensity={2}>
    <mesh>
      <icosahedronGeometry args={[1, 1]} />
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  </Float>
);

const SkillCard = ({ 
  skill, 
  color, 
  index 
}: { 
  skill: { name: string; level: number }; 
  color: string;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
    className="skill-card group relative overflow-hidden"
    style={{ transformStyle: "preserve-3d" }}
  >
    <div className="absolute top-2 right-2 w-16 h-16 opacity-60 group-hover:opacity-100 transition-opacity">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <SkillIcon color={color} />
        </Suspense>
      </Canvas>
    </div>
    
    <h4 className="text-lg font-semibold mb-2">{skill.name}</h4>
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
    <span className="text-sm text-muted-foreground mt-1">{skill.level}%</span>
  </motion.div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      color: "#a855f7",
      skills: [
        { name: "React.js", level: 80 },
        { name: "HTML", level: 80 },
        { name: "CSS", level: 85 },
        { name: "Tailwind CSS", level: 92 },
      ],
    },
    {
      title: "Backend",
      color: "#3b82f6",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "PHP", level: 82 },
        { name: "PostgreSQL", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "REST APIs", level: 92 },
      ],
    },
    {
      title: "Tools & DevOps",
      color: "#ec4899",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
      ],
    },
    {
      title: "Soft Skills",
      color: "#06b6d4",
      skills: [
        { name: "Problem Solving", level: 95 },
        { name: "Communication", level: 90 },
        { name: "Team Leadership", level: 85 },
        { name: "Time Management", level: 88 },
      ],
    },
  ];

  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <GradientBlurs variant="skills" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">My Skills</h1>
          <p className="section-subheading mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          {skillCategories.map((category, catIndex) => (
            <AnimatedSection key={category.title} delay={catIndex * 0.1}>
              <h3 
                className="text-2xl font-bold mb-6 flex items-center gap-3"
                style={{ color: category.color }}
              >
                <span className="w-3 h-3 rounded-full" style={{ background: category.color }} />
                {category.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    color={category.color}
                    index={index}
                  />
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
