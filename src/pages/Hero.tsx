import { motion } from "framer-motion";
import { ArrowRight, Download, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import ParticlesBackground from "@/components/ParticlesBackground";
import GradientBlurs from "@/components/GradientBlurs";
import FloatingIcons from "@/components/FloatingIcons";
import profilePhoto from "@/assets/profile-photo.jpeg";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <ParticlesBackground density={60} />
      <GradientBlurs variant="hero" />
      <FloatingIcons />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-6">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Hi, I'm{" "}
              <span className="neon-text">Suhaib</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6"
            >
              Full-Stack Developer
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-lg mb-8 text-center mx-auto"            >
              Passionate Full Stack Web Developer with One Year experience building scalable web applications using modern technologies and best practices.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Link to="/contact" className="btn-neon flex items-center gap-2">
                <Briefcase size={20} />
                Hire Me
              </Link>
              <a
                href="https://drive.google.com/file/d/1B5GYYZE0UmyrBxt4swqySwmvlu5OSmib/view?usp=drive_link"
                className="btn-outline-neon flex items-center gap-2"
              >
                <Download size={20} />
                Download Résumé
              </a>

              <Link
                to="/projects"
                className="btn-outline-neon flex items-center gap-2 border-secondary/60 hover:border-secondary hover:bg-secondary/10"
              >
                View Projects
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Animated rings */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{ transform: "scale(1.1)" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-secondary/20"
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                style={{ transform: "scale(1.2)" }}
              />
              
              {/* Profile frame */}
              <motion.div
                className="profile-frame animate-glow"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-card">
                  <img
                    src={profilePhoto}
                    alt="Alex Chen - Full Stack Developer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm">Scroll to explore</span>
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
