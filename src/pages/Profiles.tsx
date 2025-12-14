import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";
import { ExternalLink, Trophy, Code, Terminal, GitBranch } from "lucide-react";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";

const ProfileIcon = ({ color }: { color: string }) => (
  <Float speed={4} rotationIntensity={1} floatIntensity={2}>
    <mesh>
      <dodecahedronGeometry args={[1, 0]} />
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.9}
      />
    </mesh>
  </Float>
);

const profiles = [
  {
    name: "LeetCode",
    icon: Code,
    stats: { solved: "500+", rank: "Top 5%", streak: "150 days" },
    link: "#",
    color: "#FFA116",
    description: "Competitive programming and algorithm challenges",
  },
  {
    name: "HackerRank",
    icon: Terminal,
    stats: { badges: "15", stars: "5★", certified: "3 certs" },
    link: "#",
    color: "#00EA64",
    description: "Technical skill certifications and challenges",
  },
  {
    name: "CodeChef",
    icon: Trophy,
    stats: { rating: "1800+", contests: "50+", rank: "4★" },
    link: "#",
    color: "#5B4638",
    description: "Competitive programming contests",
  },
  {
    name: "CodeForces",
    icon: Code,
    stats: { rating: "Expert", solved: "300+", contests: "40+" },
    link: "#",
    color: "#1F8ACB",
    description: "Algorithm competitions and problem solving",
  },
  {
    name: "GitHub",
    icon: GitBranch,
    stats: { repos: "80+", contributions: "2500+", stars: "500+" },
    link: "#",
    color: "#6e5494",
    description: "Open source contributions and projects",
  },
];

const ProfileCard = ({ profile, index }: { profile: typeof profiles[0]; index: number }) => (
  <motion.a
    href={profile.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ scale: 1.03, rotateY: 5 }}
    className="glass p-6 rounded-2xl group relative overflow-hidden card-hover block"
    style={{ transformStyle: "preserve-3d" }}
  >
    {/* 3D Icon */}
    <div className="absolute top-4 right-4 w-20 h-20 opacity-60 group-hover:opacity-100 transition-opacity">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <ProfileIcon color={profile.color} />
        </Suspense>
      </Canvas>
    </div>

    {/* Content */}
    <div className="relative z-10">
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${profile.color}20` }}
      >
        <profile.icon size={24} style={{ color: profile.color }} />
      </div>

      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
        {profile.name}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-4">{profile.description}</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {Object.entries(profile.stats).map(([key, value]) => (
          <div key={key} className="text-center">
            <div className="text-lg font-bold" style={{ color: profile.color }}>
              {value}
            </div>
            <div className="text-xs text-muted-foreground capitalize">{key}</div>
          </div>
        ))}
      </div>

      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: profile.color }}>
        Visit Profile
        <ExternalLink size={14} />
      </span>
    </div>

    {/* Hover glow */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl"
      style={{ background: `radial-gradient(circle at center, ${profile.color}, transparent 70%)` }}
    />
  </motion.a>
);

const Profiles = () => {
  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <GradientBlurs variant="projects" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">Coding Profiles</h1>
          <p className="section-subheading mx-auto">
            My competitive programming and open source presence
          </p>
        </AnimatedSection>

        {/* GitHub Stats Highlight */}
        <AnimatedSection className="mb-16">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="glass-strong p-8 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 text-center">GitHub Contribution Graph</h3>
              <div className="flex justify-center">
                <img
                  src="https://ghchart.rshah.org/a855f7/alexchen"
                  alt="GitHub Contributions"
                  className="max-w-full rounded-lg opacity-80"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=200&fit=crop";
                  }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile, index) => (
            <ProfileCard key={profile.name} profile={profile} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profiles;
