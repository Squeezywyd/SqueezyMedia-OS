import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Aperture, RotateCcw } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export function Navbar() {
  const { preProductionOutput, resetProject } = useProject();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  const navItems = [
    { to: '/', label: 'Pre-Production', step: '01' },
    { to: '/production', label: 'Production', step: '02' },
    { to: '/post-production', label: 'Post-Production', step: '03' },
  ];

  const handleReset = () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }
    resetProject();
    setConfirming(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Wordmark */}
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded bg-amber-600/10 border border-amber-700/30 flex items-center justify-center group-hover:border-amber-600/60 transition-colors">
            <Aperture size={14} className="text-amber-500" />
          </div>
          <span className="text-sm font-bold tracking-[0.08em] text-[#f0ece4]">
            Squeezy<span className="text-amber-500">.Media</span>
            <span className="ml-1.5 text-[10px] font-semibold tracking-[0.15em] text-[#555] border border-[#222] rounded px-1 py-0.5 align-middle">OS</span>
          </span>
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-600/10 text-amber-400 border border-amber-700/30'
                    : 'text-[#555] hover:text-[#8a8a8a] hover:bg-[#111] border border-transparent'
                }`
              }
            >
              <span className="hidden sm:block opacity-50 font-mono">{item.step}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {preProductionOutput && (
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs text-[#555]">Project active</span>
            </div>
          )}

          {/* Reset button */}
          <button
            onClick={handleReset}
            title="Reset project"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium border transition-all duration-200 cursor-pointer ${
              confirming
                ? 'bg-red-900/30 border-red-800/50 text-red-400 hover:bg-red-900/50'
                : 'bg-transparent border-[#1e1e1e] text-[#444] hover:border-[#333] hover:text-[#8a8a8a]'
            }`}
          >
            <RotateCcw size={12} className={confirming ? 'text-red-400' : ''} />
            <span className="hidden sm:block">{confirming ? 'Confirm reset?' : 'Reset'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
