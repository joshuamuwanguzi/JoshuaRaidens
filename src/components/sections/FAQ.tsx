import { motion } from "framer-motion";
import { useState } from "react";
import { container, item } from "../../utils/animations";
import { faqs } from "../../data/content";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container-narrow max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Common Questions
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Frequently Asked </span>
            <span className="gradient-text">Questions</span>
          </motion.h2>
        </motion.div>

        <motion.div className="space-y-4" variants={container}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="glass-card overflow-hidden"
              variants={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <button
                className="w-full p-6 text-left flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                data-hover="true"
              >
                <span className="text-lg font-medium" style={{ color: 'var(--text-primary)' }}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
                </motion.div>
              </button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0" style={{ color: 'var(--text-secondary)' }}>
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
