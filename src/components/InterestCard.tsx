import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface InterestCardProps {
  title: string;
  description: string;
  imageUrl: string;
  index: number;
}

export default function InterestCard({ title, description, imageUrl, index }: InterestCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="group relative w-full mb-16 md:mb-24 last:mb-0"
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Image Side */}
        <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ${!isEven ? 'md:order-2' : ''}`}>
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-foreground/5 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        {/* Content Side */}
        <div className={`flex flex-col justify-center ${!isEven ? 'md:items-end md:text-right md:pr-12' : 'md:pl-12'}`}>
          <span className="text-secondary font-medium tracking-widest text-sm uppercase mb-3">0{index + 1}</span>
          <h3 className="text-3xl md:text-5xl font-serif mb-6 text-foreground group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-lg mb-8 max-w-md">
            {description}
          </p>
          <button className={`flex items-center gap-2 text-foreground font-medium tracking-wide uppercase text-xs hover:text-primary transition-colors duration-300 group/btn ${!isEven ? 'flex-row-reverse' : ''}`}>
            <span>Discover More</span>
            <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${!isEven ? 'group-hover/btn:-translate-x-1' : 'group-hover/btn:translate-x-1'}`} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
