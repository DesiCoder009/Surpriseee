import { motion } from "framer-motion";
import natasha1 from "@/assets/natasha-1.png";
import natasha2 from "@/assets/natasha-2.png";
import natasha3 from "@/assets/natasha-3.png";
import natasha4 from "@/assets/natasha-4.png";
import natasha5 from "@/assets/natasha-5.png";
import { useState } from "react";

const photos = [natasha4, natasha3, natasha5, natasha2, natasha1];

const Index = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Lightbox */}
      {selected !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={photos[selected]}
            alt="Natasha"
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
          />
        </motion.div>
      )}

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-body tracking-[0.3em] uppercase text-muted-foreground mb-6">
            March 8, 2026
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-semibold text-foreground leading-[0.95] mb-6">
            Happy Women's
            <br />
            <span className="text-primary italic">Day</span>
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="h-[2px] bg-accent mx-auto mb-8"
          />
          <p className="text-xl sm:text-2xl font-display italic text-primary font-medium">
            Natasha
          </p>
          <p className="mt-6 text-base sm:text-lg font-body text-muted-foreground max-w-md mx-auto leading-relaxed">
            Here's to you — your energy, your vibe, your unapologetic self. 
            You inspire more people than you know. Keep shining. ✨
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10"
        >
          <div className="w-[1px] h-12 bg-primary/30 mx-auto mb-2" />
          <p className="text-xs font-body tracking-widest uppercase text-muted-foreground">scroll</p>
        </motion.div>
      </section>

      {/* Photo Gallery */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-body tracking-[0.3em] uppercase text-muted-foreground mb-12"
        >
          A few moments
        </motion.p>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setSelected(i)}
            >
              <div className="overflow-hidden rounded-lg">
                <img
                  src={photo}
                  alt={`Natasha ${i + 1}`}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Message */}
      <section className="px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-lg mx-auto"
        >
          <p className="text-3xl sm:text-4xl font-display italic text-foreground leading-snug mb-8">
            "The world is better with women like you in it."
          </p>
          <div className="w-16 h-[2px] bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-sm tracking-wide">
            Happy Women's Day, Natasha 💐
          </p>
        </motion.div>
      </section>

      <footer className="py-8 text-center">
        <p className="text-xs text-muted-foreground/50 font-body">Made with ♥</p>
      </footer>
    </div>
  );
};

export default Index;
