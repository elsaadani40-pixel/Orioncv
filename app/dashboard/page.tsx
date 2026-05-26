'use client';

import { motion } from 'framer-motion';
import { DocumentsSection } from '@/components/dashboard/DocumentsSection';
import { JobOpeningsSection } from '@/components/dashboard/JobOpeningsSection';
import { CareerMapSection } from '@/components/dashboard/CareerMapSection';
import { TipsGuidesSection } from '@/components/dashboard/TipsGuidesSection';
import { InterviewsSection } from '@/components/dashboard/InterviewsSection';
import { ToolsSection } from '@/components/dashboard/ToolsSection';

export default function DashboardPage() {
  return (
    <div className="space-y-10 md:space-y-14 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <DocumentsSection />
      </motion.div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <JobOpeningsSection />
        <CareerMapSection />
      </div>
      <TipsGuidesSection />
      <InterviewsSection />
      <ToolsSection />
    </div>
  );
}
