import { motion } from "framer-motion";
import { ExternalLink, Calendar, Clock } from "lucide-react";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";

const articles = [
  {
    title: "Building Scalable React Applications with TypeScript",
    description: "A comprehensive guide to architecting large-scale React applications using TypeScript best practices.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=300&fit=crop",
    date: "Dec 2024",
    readTime: "8 min read",
    link: "#",
    tags: ["React", "TypeScript"],
  },
  {
    title: "The Future of Web Development: What's Next in 2025",
    description: "Exploring emerging trends, technologies, and paradigms shaping the future of web development.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=300&fit=crop",
    date: "Nov 2024",
    readTime: "6 min read",
    link: "#",
    tags: ["Web Dev", "Trends"],
  },
  {
    title: "Mastering Framer Motion: Advanced Animation Techniques",
    description: "Deep dive into creating stunning animations and micro-interactions with Framer Motion.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=300&fit=crop",
    date: "Oct 2024",
    readTime: "10 min read",
    link: "#",
    tags: ["Animation", "React"],
  },
  {
    title: "Three.js for Beginners: Creating 3D Experiences",
    description: "Step-by-step tutorial on building immersive 3D web experiences with Three.js and React.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=300&fit=crop",
    date: "Sep 2024",
    readTime: "12 min read",
    link: "#",
    tags: ["Three.js", "3D"],
  },
  {
    title: "Optimizing Performance in Modern Web Apps",
    description: "Proven strategies and techniques for building blazing-fast web applications.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
    date: "Aug 2024",
    readTime: "7 min read",
    link: "#",
    tags: ["Performance", "Optimization"],
  },
  {
    title: "Building Beautiful UIs with Tailwind CSS",
    description: "Tips and tricks for creating stunning user interfaces using Tailwind CSS utility classes.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop",
    date: "Jul 2024",
    readTime: "5 min read",
    link: "#",
    tags: ["CSS", "Tailwind"],
  },
];

const ArticleCard = ({ article, index }: { article: typeof articles[0]; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className="glass rounded-2xl overflow-hidden group cursor-pointer"
  >
    <a href={article.link} className="block">
      <div className="relative overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
        
        {/* Tags */}
        <div className="absolute top-4 left-4 flex gap-2">
          {article.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full glass">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {article.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {article.readTime}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {article.description}
        </p>

        <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
          Read Article
          <ExternalLink size={14} />
        </span>
      </div>
    </a>
  </motion.article>
);

const Articles = () => {
  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <GradientBlurs variant="skills" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">Featured Articles</h1>
          <p className="section-subheading mx-auto">
            Thoughts, tutorials, and insights on web development
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={article.title} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
