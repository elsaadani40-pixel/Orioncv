'use client';

import { motion } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';

const jobs = [
  { title: 'Senior Frontend Engineer', company: 'Vercel', match: 94, logo: 'V' },
  { title: 'Product Designer', company: 'Linear', match: 87, logo: 'L' },
  { title: 'Full Stack Developer', company: 'Notion', match: 76, logo: 'N' },
];

export function JobOpeningsSection() {
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="section-title text-xl">Recommended Jobs</h2>
        <button className="text-xs text-primary hover:text-primary/80 transition">View all →</button>
      </div>
      <div className="space-y-3">
        {jobs.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.01 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <Rocket3DIcon size={36} />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">{job.title}</h3>
                <p className="text-xs text-gray-400">{job.company}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 px-2 py-1 rounded-full text-xs font-medium text-primary whitespace-nowrap">
                  {job.match}% match
                </div>
                <button className="p-2 rounded-full hover:bg-white/10 transition"><FiBookmark size={16} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
