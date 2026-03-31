import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Loader2, Sparkles, Target, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { roadmapAPI } from '../api';

const Generate: React.FC = () => {
  const navigate = useNavigate();
  const [goal, setGoal] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [timeAvailable, setTimeAvailable] = useState('6 months');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Send input to the API wrapper
      // 2. Wait for backend to generate, validate, and save directly to DB
      const result = await roadmapAPI.generate(goal, skillLevel, timeAvailable);
      
      // 3. Immediately redirect user to the history view of their new roadmap!
      navigate(`/history/${result.id}`);
      
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || err.message || 'Something went wrong. Please try again or check API configuration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      {/* Header */}
      <header className="text-center space-y-4 pt-4 pb-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center p-4 bg-blue-500/10 dark:bg-blue-500/20 rounded-full border border-blue-500/20 mb-4 shadow-[0_0_30px_rgba(59,130,246,0.2)] dark:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
        >
          <BrainCircuit className="w-10 h-10 text-blue-600 dark:text-blue-400" />
        </motion.div>
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-400"
        >
          AI Career Roadmap
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
        >
          Turn your career aspirations into a structured, step-by-step actionable plan powered by AI.
        </motion.p>
      </header>

      {/* Input Form */}
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-panel p-6 md:p-8 max-w-3xl mx-auto"
      >
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-500 dark:text-blue-400" /> What is your career goal?
            </label>
            <input 
              type="text" 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Full Stack Developer, Data Scientist, UX Designer" 
              className="glass-input text-lg py-4"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Skill Level</label>
              <select 
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value)}
                className="glass-input appearance-none cursor-pointer dark:bg-slate-800"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Time Availability</label>
              <select 
                value={timeAvailable}
                onChange={(e) => setTimeAvailable(e.target.value)}
                className="glass-input appearance-none cursor-pointer dark:bg-slate-800"
              >
                <option value="1 month">1 month (Crash Course)</option>
                <option value="3 months">3 months (Fast Track)</option>
                <option value="6 months">6 months (Standard)</option>
                <option value="1 year">1 year (Comprehensive)</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading || !goal.trim()}
            className="primary-button w-full flex items-center justify-center gap-2 py-4 mt-4 relative overflow-hidden group"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-semibold text-lg">Architecting Pathways...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                <span className="font-semibold text-lg">Generate Roadmap</span>
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Display user facing errors logically */}
      {error && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-xl flex items-center justify-center gap-3 text-center"
        >
          <AlertCircle className="w-5 h-5" />
          <p>{error}</p>
        </motion.div>
      )}
    </div>
  );
};

export default Generate;
