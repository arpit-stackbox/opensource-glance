interface ActionButtonsProps {
  onGetRandom: () => void;
  onNextRepository: () => void;
  onRefresh: () => void;
  loading: boolean;
  hasRepository: boolean;
}

function ActionButtons({ 
  onGetRandom, 
  onRefresh, 
  loading, 
  hasRepository 
}: ActionButtonsProps) {
  
  if (!hasRepository) {
    // Show only the main "Discover" button when no repository is displayed
    return (
      <div className="text-center mb-8">
        <div className="relative">
          <button
            onClick={onGetRandom}
            disabled={loading}
            className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none text-sm md:text-base px-6 md:px-8 py-3 md:py-4 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Loading Repositories...
                </>
              ) : (
                <>
                  <span className="text-lg md:text-xl">🎲</span>
                  Discover 20 Amazing Projects
                </>
              )}
            </span>
            {!loading && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            )}
          </button>
        </div>
        {loading && (
          <p className="text-slate-600 mt-4 text-xs md:text-sm font-medium">
            Fetching the best open source projects from GitHub...
          </p>
        )}
      </div>
    );
  }

  // Show navigation and refresh buttons when repositories are loaded
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-8">
      <button
        onClick={onRefresh}
        disabled={loading}
        className="btn-secondary disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none group text-xs md:text-sm"
      >
        <span className="flex items-center gap-1.5 md:gap-2">
          <svg 
            className={`w-3 h-3 md:w-4 md:h-4 transition-transform duration-200 ${loading ? 'animate-spin' : 'group-hover:rotate-180'}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Load New 20 Projects
        </span>
      </button>
    </div>
  );
}

export default ActionButtons;
