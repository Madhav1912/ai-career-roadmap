import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { RoadmapData } from '../types';

import { 
  CheckCircle2, 
  BookOpen, 
  Wrench, 
  Lightbulb, 
  Calendar,
  ExternalLink,
  Milestone,
  Download,
  Loader2,
  AlertTriangle
} from 'lucide-react';

interface Props {
  roadmap: RoadmapData;
}

const RoadmapView: React.FC<Props> = ({ roadmap }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  if (!roadmap) {
    return (
      <div className="p-8 text-center bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl border border-red-200 dark:border-red-800 flex flex-col items-center">
        <AlertTriangle className="w-12 h-12 mb-4" />
        <h3 className="text-xl font-bold mb-2">Invalid Roadmap Data</h3>
        <p>The roadmap data could not be loaded or is in an invalid format.</p>
      </div>
    );
  }

  // Safe defaults for all properties to prevent map() crashes on undefined
  const goal = roadmap?.goal || 'Your Goal';
  const timeline = Array.isArray(roadmap?.timeline) ? roadmap.timeline : [];
  const projects = Array.isArray(roadmap?.projects) ? roadmap.projects : [];
  const skills = Array.isArray(roadmap?.skills) ? roadmap.skills : [];
  const tools = Array.isArray(roadmap?.tools) ? roadmap.tools : [];
  const resources = Array.isArray(roadmap?.resources) ? roadmap.resources : [];

  const handleDownloadPDF = async () => {
    if (!roadmap) return;
    setDownloading(true);
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 18;
      const maxW = pageW - margin * 2;
      let y = margin;

      const checkPage = (needed: number) => {
        if (y + needed > pageH - margin) {
          doc.addPage();
          y = margin;
        }
      };

      const writeText = (text: string, fontSize: number, color: [number,number,number], bold = false, indent = 0) => {
        doc.setFontSize(fontSize);
        doc.setTextColor(...color);
        doc.setFont('helvetica', bold ? 'bold' : 'normal');
        const lines = doc.splitTextToSize(text, maxW - indent);
        checkPage(lines.length * (fontSize * 0.45) + 2);
        doc.text(lines, margin + indent, y);
        y += lines.length * (fontSize * 0.45) + 2;
      };

      const drawDivider = () => {
        checkPage(6);
        doc.setDrawColor(200, 200, 200);
        doc.line(margin, y, pageW - margin, y);
        y += 4;
      };

      // ── Header ──────────────────────────────────────────────
      doc.setFillColor(15, 23, 42);
      doc.rect(0, 0, pageW, 28, 'F');
      doc.setFontSize(18);
      doc.setTextColor(94, 234, 212);
      doc.setFont('helvetica', 'bold');
      doc.text('AI Career Roadmap', margin, 12);
      doc.setFontSize(10);
      doc.setTextColor(148, 163, 184);
      doc.setFont('helvetica', 'normal');
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, 20);
      y = 36;

      // ── Title ────────────────────────────────────────────────
      writeText(`Roadmap: ${goal}`, 20, [30, 64, 175], true);
      y += 2;
      drawDivider();

      // ── Timeline ─────────────────────────────────────────────
      if (timeline.length > 0) {
        writeText('📅 Timeline', 14, [13, 148, 136], true);
        y += 1;
        timeline.forEach((step, i) => {
          checkPage(20);
          writeText(`${i + 1}. ${step.name}`, 11, [30, 64, 175], true, 3);
          writeText(step.description, 10, [55, 65, 81], false, 6);
          y += 2;
        });
        drawDivider();
      }

      // ── Key Skills ───────────────────────────────────────────
      if (skills.length > 0) {
        writeText('✅ Key Skills', 14, [79, 70, 229], true);
        y += 1;
        skills.forEach(skill => {
          checkPage(16);
          writeText(`• ${skill.name}`, 11, [79, 70, 229], true, 3);
          writeText(skill.description, 10, [55, 65, 81], false, 6);
          y += 1;
        });
        drawDivider();
      }

      // ── Recommended Projects ──────────────────────────────────
      if (projects.length > 0) {
        writeText('💡 Recommended Projects', 14, [161, 98, 7], true);
        y += 1;
        projects.forEach(proj => {
          checkPage(18);
          writeText(`▶ ${proj.title}  [${proj.difficulty}]`, 11, [161, 98, 7], true, 3);
          writeText(proj.description, 10, [55, 65, 81], false, 6);
          y += 2;
        });
        drawDivider();
      }

      // ── Tools ────────────────────────────────────────────────
      if (tools.length > 0) {
        writeText('🔧 Tech & Tools', 14, [190, 24, 93], true);
        y += 1;
        writeText(tools.join('  •  '), 10, [55, 65, 81], false, 3);
        y += 2;
        drawDivider();
      }

      // ── Resources ────────────────────────────────────────────
      if (resources.length > 0) {
        writeText('📚 Resources', 14, [126, 34, 206], true);
        y += 1;
        resources.forEach(res => {
          checkPage(16);
          writeText(`[${res.type}] ${res.name}`, 11, [126, 34, 206], true, 3);
          if (res.link && res.link !== '#') {
            doc.setFontSize(9);
            doc.setTextColor(59, 130, 246);
            doc.setFont('helvetica', 'normal');
            const linkLines = doc.splitTextToSize(res.link, maxW - 6);
            checkPage(linkLines.length * 4 + 2);
            doc.textWithLink(res.link, margin + 6, y, { url: res.link });
            y += linkLines.length * 4 + 2;
          }
          y += 1;
        });
      }

      // ── Footer on all pages ───────────────────────────────────
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.setFont('helvetica', 'normal');
        doc.text(`AI Career Roadmap — ${goal}  |  Page ${p} of ${totalPages}`, margin, pageH - 8);
      }

      doc.save(`Roadmap_${goal.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Failed to download PDF. See console for details.');
    } finally {
      setDownloading(false);
    }
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Top Action Bar */}
      <div className="flex justify-end gap-3 px-4">
        <button 
          onClick={handleDownloadPDF} 
          disabled={downloading}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 dark:bg-slate-700/50 dark:hover:bg-slate-600 border border-slate-600 dark:border-slate-600/50 rounded-lg text-slate-100 font-medium transition-colors shadow-lg disabled:opacity-50"
        >
          {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          Export PDF
        </button>
      </div>

      {/* Captured View reference */}
      <div ref={contentRef} className="space-y-12 p-4 md:p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-transparent dark:border-slate-800">
        
        {/* Overview Section */}
        <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-700/50">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500 dark:from-teal-400 dark:to-emerald-400 pb-2">
            Your Personal Roadmap to {goal}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Timeline Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {timeline.length > 0 && (
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">
                  <Calendar className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Timeline</h3>
                </div>
                <div className="relative border-l-2 border-slate-300 dark:border-slate-700/50 ml-3 pl-8 space-y-8">
                  {timeline.map((step, idx) => (
                    <motion.div key={idx} variants={itemVariants} className="relative">
                      <span className="absolute -left-[45px] top-1 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-teal-500 flex items-center justify-center">
                        <Milestone className="w-3 h-3 text-teal-500 dark:text-teal-400" />
                      </span>
                      <div className="p-5 bg-white dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700/30 hover:border-teal-400 dark:hover:border-teal-500/30 transition-colors shadow-sm">
                        <h4 className="text-xl font-bold text-teal-700 dark:text-teal-300 mb-2">{step.name}</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {projects.length > 0 && (
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">
                  <Lightbulb className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Recommended Projects</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj, idx) => (
                    <motion.div key={idx} variants={itemVariants} className="bg-white dark:bg-slate-800/40 p-5 rounded-xl border border-slate-200 dark:border-slate-700/50 hover:border-yellow-400 dark:hover:border-yellow-500/50 transition-colors shadow-md group">
                      <div className="flex justify-between items-start mb-3 gap-2">
                        <h4 className="font-bold text-lg text-yellow-800 dark:text-yellow-100 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">{proj.title}</h4>
                        <span className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 whitespace-nowrap">
                          {proj.difficulty}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
                        {proj.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            
            {skills.length > 0 && (
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel p-6"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Key Skills</h3>
                </div>
                <div className="space-y-4 lg:space-y-6">
                  {skills.map((skill, idx) => (
                    <motion.div key={idx} variants={itemVariants}>
                      <h4 className="font-semibold text-indigo-700 dark:text-indigo-300 text-md">{skill.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {tools.length > 0 && (
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel p-6"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">
                  <Wrench className="w-5 h-5 text-pink-500 dark:text-pink-400" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Tech & Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.section>
            )}

            {resources.length > 0 && (
              <motion.section 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="glass-panel p-6"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">
                  <BookOpen className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Resources</h3>
                </div>
                <div className="space-y-3">
                  {resources.map((res, idx) => (
                    <motion.a 
                      key={idx} 
                      variants={itemVariants}
                      href={res.link !== '#' ? res.link : undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all shadow-sm group"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                          {res.type}
                        </span>
                        {res.link !== '#' && <ExternalLink className="w-3 h-3 text-slate-400 dark:text-slate-500 group-hover:text-purple-600 dark:group-hover:text-purple-400" />}
                      </div>
                      <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200">{res.name}</h4>
                    </motion.a>
                  ))}
                </div>
              </motion.section>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapView;
