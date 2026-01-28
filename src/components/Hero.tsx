import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=warm%20earth%20tones%20nature%20landscape%20minimalist%20elegant%20travel%20aesthetic&image_size=landscape_16_9"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-90"
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-background/40 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-foreground mb-8 tracking-tighter"
        >
          Kate Wolff
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative inline-block"
        >
          <p className="text-xl md:text-3xl text-foreground/90 font-light italic tracking-widest uppercase">
            These Are a Few of My Favorite Things...
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/60">Scroll</span>
        <div className="w-[1px] h-12 bg-foreground/40" />
      </motion.div>
    </section>
  );
}
