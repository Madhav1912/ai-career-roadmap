import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { roadmapAPI, type RoadmapRecord } from '../api';
import { Clock, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const History: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<RoadmapRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    roadmapAPI.getHistory()
      .then(data => {
        setRoadmaps(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch history');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex items-center gap-3 mb-8">
        <Clock className="w-8 h-8 text-blue-500" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Your Journey History</h2>
      </div>

      {roadmaps.length === 0 ? (
        <div className="glass-panel p-10 text-center text-slate-500 dark:text-slate-400">
          <p className="text-lg">You haven't generated any roadmaps yet.</p>
          <Link to="/" className="inline-block mt-4 text-primary-500 hover:text-primary-600 font-medium">
            Create your first roadmap &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadmaps.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel p-6 flex flex-col hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {item.goal}
              </h3>
              <div className="text-sm text-slate-500 dark:text-slate-400 flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md">
                  {item.skill_level}
                </span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md">
                  {item.time_availability}
                </span>
              </div>
              
              <div className="mt-auto pt-4 flex justify-between items-center border-t border-slate-200 dark:border-slate-700/50">
                <p className="text-xs text-slate-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </p>
                <Link 
                  to={`/history/${item.id}`} 
                  className="flex items-center gap-1 text-sm font-semibold text-blue-500 hover:text-blue-600"
                >
                  View <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
