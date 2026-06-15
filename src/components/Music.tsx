import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { musicTracks, bandInfo } from "../data";
import { useState } from "react";
import { Play, Pause, Music as MusicIcon, Mic2, Guitar, Drumstick } from "lucide-react";

const Music = () => {
  const [isPlaying, setIsPlaying] = useState<number | null>(null);

  return (
    <section id="music" className="section-padding relative">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Music & Production
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Sonic </span>
            <span className="gradient-text-violet">Expressions</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="glass-card p-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-5xl flex-shrink-0">
              🎸
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{bandInfo.name}</h3>
              <p className="font-medium mb-3" style={{ color: 'var(--accent-primary)' }}>{bandInfo.role}</p>
              <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{bandInfo.description}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                {bandInfo.achievements.map((achievement, index) => (
                  <span
                    key={index}
                    className="text-sm px-4 py-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-primary)' }}
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="space-y-4" variants={container}>
          {musicTracks.map((track, index) => (
            <motion.div
              key={track.id}
              className="glass-card p-4 flex items-center gap-4 group cursor-pointer"
              variants={item}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setIsPlaying(isPlaying === track.id ? null : track.id)}
              whileHover={{ x: 8 }}
            >
              <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0" style={{
                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2))'
              }}>
                <MusicIcon className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold truncate group-hover:gradient-text-violet transition-all" style={{ color: 'var(--text-primary)' }}>
                  {track.title}
                </h4>
                <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>{track.artist}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
                  {track.genre}
                </span>
                <span className="text-sm w-12 text-right" style={{ color: 'var(--text-tertiary)' }}>
                  {track.duration}
                </span>
                <motion.button
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isPlaying === track.id ? (
                    <Pause className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white ml-1" />
                  )}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 flex justify-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { icon: Guitar, label: "Guitar" },
            { icon: Mic2, label: "Vocals" },
            { icon: Drumstick, label: "Production" },
            { icon: MusicIcon, label: "Composition" }
          ].map((skill, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.2, y: -5 }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{
                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2))'
              }}>
                <skill.icon className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />
              </div>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{skill.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Music;
