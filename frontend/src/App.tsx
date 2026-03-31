import React, { Component } from 'react';
import type { ErrorInfo } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Moon, Sun, History as HistoryIcon, PlusCircle, AlertTriangle } from 'lucide-react';
import { useTheme } from './context/ThemeContext';
import Generate from './pages/Generate';
import History from './pages/History';
import RoadmapDetail from './pages/RoadmapDetail';

// Error Boundary to prevent white blank screens when crashes happen in the component tree
class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-4 font-sans">
          <div className="max-w-lg w-full bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-red-200 dark:border-red-900/30 text-center">
            <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Application Error</h1>
            <p className="mb-6 text-slate-600 dark:text-slate-400">
              We encountered an unexpected error. This often happens if data fails to parse correctly or is missing.
            </p>
            <div className="text-left bg-red-50 dark:bg-red-900/20 p-4 rounded-xl overflow-x-auto text-sm mb-6 border border-red-100 dark:border-red-800/30">
              <pre className="text-red-600 dark:text-red-400 font-mono">
                {this.state.error?.toString()}
              </pre>
            </div>
            <button 
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/';
              }}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-red-500/30"
            >
              Restart Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}


function App() {
  console.log("App component starts rendering...");
  const { theme, toggleTheme } = useTheme();
  console.log("App component retrieved theme context:", theme);
  const location = useLocation();
  console.log("App component retrieved location:", location.pathname);

  const isCurrentPath = (path: string) => location.pathname === path;

  console.log("App component returning JSX...");
  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-500">
      
      {/* Navigation Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo area */}
            <Link to="/" className="flex items-center gap-2 group">
              <BrainCircuit className="w-8 h-8 text-blue-600 dark:text-blue-500 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700 dark:from-blue-400 dark:to-indigo-400 tracking-tight">
                AI Roadmap
              </span>
            </Link>

            {/* Links and Controls */}
            <div className="flex items-center gap-2 md:gap-6">
              <div className="hidden md:flex items-center gap-4 bg-slate-100 dark:bg-slate-800/50 px-2 py-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <Link 
                  to="/" 
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${isCurrentPath('/') ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                  <PlusCircle className="w-4 h-4" /> Generate
                </Link>
                <Link 
                  to="/history" 
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${isCurrentPath('/history') || location.pathname.includes('/history/') ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                  <HistoryIcon className="w-4 h-4" /> History
                </Link>
              </div>

              {/* Theme Toggle Button */}
              <button 
                onClick={toggleTheme}
                className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Routing Content Container */}
      <main className="flex-1 w-full p-4 md:p-8">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Generate />} />
            <Route path="/history" element={<History />} />
            <Route path="/history/:id" element={<RoadmapDetail />} />
            <Route path="*" element={<div className="flex flex-col items-center justify-center py-20 text-center"><AlertTriangle className="w-12 h-12 text-yellow-500 mb-4" /><h2 className="text-2xl font-bold">404 - Page Not Found</h2><p className="mt-2 text-slate-500">The page you are looking for does not exist.</p><Link to="/" className="mt-6 text-blue-500 hover:underline">Go Home</Link></div>} />
          </Routes>
        </ErrorBoundary>
      </main>

    </div>
  );
}

export default App;
