import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { roadmapAPI, type RoadmapRecord } from '../api';
import RoadmapView from '../components/RoadmapView';
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';

const RoadmapDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<RoadmapRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    roadmapAPI.getById(id)
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Roadmap not found or server error.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col h-[60vh] items-center justify-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-yellow-500" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Roadmap Unavailable</h2>
        <p className="text-slate-500">{error}</p>
        <Link to="/history" className="text-blue-500 hover:underline">Return to History</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <Link 
        to="/history" 
        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg mb-8 transition-colors font-medium border border-slate-200 dark:border-slate-700"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to History
      </Link>

      {/* Reusing our powerful RoadmapView for perfectly formatted display and PDF exporting */}
      <RoadmapView roadmap={data.roadmap_data} />
    </div>
  );
};

export default RoadmapDetail;
