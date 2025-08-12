import { useEffect, useState } from 'react';

function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const pref = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const enableDark = pref ? pref === 'dark' : systemPrefersDark;
    document.documentElement.classList.toggle('dark', enableDark);
    setIsDark(enableDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-200/60 dark:border-slate-700/60">
      <div className="container mx-auto px-4 py-2 md:py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm md:text-base">OS</span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-slate-100">Open Source Glance</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-3">
            <nav className="hidden md:flex items-center space-x-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
              >
                GitHub
              </a>
              <a 
                href="https://opensource.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
              >
                Open Source
              </a>
            </nav>

            <button aria-label="Toggle theme" onClick={toggleTheme} className="btn-icon">
              {isDark ? (
                // Sun icon
                <svg className="w-4 h-4 text-amber-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
                  <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05 4.636 4.636m12.728 0L16.95 6.05M6.05 17.95l-1.414 1.414" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ) : (
                // Moon icon
                <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
