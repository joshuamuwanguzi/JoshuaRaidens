import { motion } from "framer-motion";
import { container, item } from "../../utils/animations";
import { testimonials } from "../../data/content";
import { Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Client Stories
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>What People </span>
            <span className="gradient-text">Say</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={container}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="glass-card p-8"
              variants={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + i * 0.1 }}
                  >
                    <Star className="w-5 h-5 fill-yellow-500" style={{ color: '#fbbf24' }} />
                  </motion.div>
                ))}
              </div>

              <p
                className="text-lg mb-6 leading-relaxed italic"
                style={{ color: 'var(--text-secondary)' }}
              >
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
