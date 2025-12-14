import { motion } from "framer-motion";

interface GradientBlursProps {
  variant?: "hero" | "about" | "skills" | "projects" | "contact";
}

const GradientBlurs = ({ variant = "hero" }: GradientBlursProps) => {
  const blurConfigs = {
    hero: [
      { color: "bg-primary", size: "w-96 h-96", position: "top-20 -left-48", delay: 0 },
      { color: "bg-secondary", size: "w-80 h-80", position: "top-40 right-20", delay: 1 },
      { color: "bg-accent", size: "w-72 h-72", position: "bottom-20 left-1/3", delay: 2 },
    ],
    about: [
      { color: "bg-secondary", size: "w-96 h-96", position: "top-10 right-10", delay: 0 },
      { color: "bg-primary", size: "w-80 h-80", position: "bottom-20 left-20", delay: 1 },
    ],
    skills: [
      { color: "bg-accent", size: "w-96 h-96", position: "top-20 left-1/4", delay: 0 },
      { color: "bg-primary", size: "w-72 h-72", position: "bottom-10 right-10", delay: 1 },
      { color: "bg-secondary", size: "w-64 h-64", position: "top-1/2 right-1/4", delay: 2 },
    ],
    projects: [
      { color: "bg-primary", size: "w-[500px] h-[500px]", position: "top-0 -right-48", delay: 0 },
      { color: "bg-accent", size: "w-96 h-96", position: "bottom-0 -left-48", delay: 1 },
    ],
    contact: [
      { color: "bg-secondary", size: "w-96 h-96", position: "top-1/4 left-1/4", delay: 0 },
      { color: "bg-accent", size: "w-80 h-80", position: "bottom-1/4 right-1/4", delay: 1 },
    ],
  };

  const blurs = blurConfigs[variant];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {blurs.map((blur, index) => (
        <motion.div
          key={index}
          className={`gradient-blur ${blur.color} ${blur.size} ${blur.position}`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 0.4, 
            scale: 1,
            x: [0, 20, 0, -20, 0],
            y: [0, -20, 0, 20, 0],
          }}
          transition={{
            opacity: { duration: 1, delay: blur.delay * 0.3 },
            scale: { duration: 1.5, delay: blur.delay * 0.3 },
            x: { duration: 20, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </div>
  );
};

export default GradientBlurs;
