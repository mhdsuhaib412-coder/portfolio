import { motion } from "framer-motion";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";
import { Code2, Palette, Rocket, Heart } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpeg";

const About = () => {
  const highlights = [
    { icon: Code2, title: "1 Year", description: "Coding Experience" },
    { icon: Palette, title: "5+", description: "Projects Completed" },
    { icon: Heart, title: "100%", description: "Dedication" },
  ];

  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <GradientBlurs variant="about" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">About Me</h1>
          <p className="section-subheading mx-auto">
            Passionate developer turning complex problems into elegant solutions
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <AnimatedSection direction="left" className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-neon-gradient rounded-3xl blur-xl opacity-30 -z-10 transform rotate-6" />
              <div className="glass p-3 rounded-3xl neon-border">
                <img
                  src={profilePhoto}
                  alt="About Suhaib"
                  className="w-80 h-96 object-cover rounded-2xl"
                />
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Content Side */}
          <AnimatedSection direction="right" className="space-y-6">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 neon-text">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
             Hi, I’m Mohammed Suhaib, a dedicated MERN Stack Developer with 6 months of professional 
             experience at Hasnate, where I built and maintained modern, responsive, and scalable web applications. I enjoy creating seamless user
              experiences and writing clean, efficient code that turns ideas into functional products.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I have worked on various full-stack projects using MongoDB, Express.js, React.js, and Node.js,
                 along with additional experience in Next.js, PHP, Laravel, WordPress, and JavaScript.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My focus is on building optimized front-end interfaces and robust 
                backend services that work together smoothly.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass p-6 rounded-xl text-center card-hover"
                >
                  <item.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h4 className="text-2xl font-bold neon-text">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
