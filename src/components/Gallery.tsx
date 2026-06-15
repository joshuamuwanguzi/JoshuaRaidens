import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { galleryItems } from "../data";
import { useState } from "react";
import { X } from "lucide-react";

const Gallery = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container-wide">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Creative Work
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Visual </span>
            <span className="gradient-text">Gallery</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={container}
        >
          {galleryItems.map((galleryItem, index) => (
            <motion.div
              key={galleryItem.id}
              className="glass-card overflow-hidden cursor-pointer"
              variants={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedId(galleryItem.id)}
            >
              <div className="aspect-square relative flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
              }}>
                <div className="text-4xl">
                  {galleryItem.category === 'music' && '🎸'}
                  {galleryItem.category === 'photography' && '📷'}
                  {galleryItem.category === 'graphics' && '🎨'}
                  {galleryItem.category === 'video' && '🎬'}
                  {galleryItem.category === 'sports' && '🏀'}
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{galleryItem.title}</h4>
                <p className="text-xs capitalize" style={{ color: 'var(--text-muted)' }}>{galleryItem.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedId && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'var(--bg-primary)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedId(null)}
        >
          <motion.button
            className="absolute top-4 right-4 p-2 rounded-full"
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
            onClick={() => setSelectedId(null)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-6 h-6" style={{ color: 'var(--text-primary)' }} />
          </motion.button>
          
          <motion.div
            className="glass-card p-8 max-w-2xl w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video rounded-xl flex items-center justify-center mb-6" style={{
              background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
            }}>
              <span className="text-6xl">
                {galleryItems.find(i => i.id === selectedId)?.category === 'music' && '🎸'}
                {galleryItems.find(i => i.id === selectedId)?.category === 'photography' && '📷'}
                {galleryItems.find(i => i.id === selectedId)?.category === 'graphics' && '🎨'}
                {galleryItems.find(i => i.id === selectedId)?.category === 'video' && '🎬'}
                {galleryItems.find(i => i.id === selectedId)?.category === 'sports' && '🏀'}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              {galleryItems.find(i => i.id === selectedId)?.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              {galleryItems.find(i => i.id === selectedId)?.description}
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
