import { Repository } from '../../types/repository';
import RepositoryCard from './RepositoryCard';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';
import { useEffect } from 'react';

interface RepositoryDisplayProps {
  repository: Repository | null;
  loading: boolean;
  error: string | null;
  onBackToDiscovery?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  currentIndex?: number;
  totalRepositories?: number;
}

function RepositoryDisplay({ 
  repository, 
  loading, 
  error, 
  onBackToDiscovery,
  onNext,
  onPrevious,
  currentIndex = 0,
  totalRepositories = 0
}: RepositoryDisplayProps) {
  
  // Add keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (loading || !repository) return;
      
      if (event.key === 'ArrowLeft' && onPrevious) {
        onPrevious();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [loading, repository, onNext, onPrevious]);
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!repository) {
    return (
      <div className="text-center py-12 md:py-16">
        <div className="text-5xl md:text-6xl mb-4 md:mb-6 animate-bounce">🔍</div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-700 mb-2 md:mb-3">
          Ready to explore?
        </h2>
        <p className="text-sm md:text-base text-slate-500 max-w-md mx-auto">
          Click the button above to discover amazing open source projects!
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Repository Counter */}
      {totalRepositories > 1 && (
        <div className="text-center mb-4 md:mb-6">
          <span className="counter-badge text-xs">
            {currentIndex + 1} of {totalRepositories}
          </span>
          <p className="text-slate-500 text-xs mt-1 font-medium">
            Use ← → arrow keys to navigate
          </p>
        </div>
      )}

      {/* Navigation and Repository Card Container */}
      <div className="relative flex items-center justify-center px-12 md:px-16">
        {/* Previous Button */}
        {onPrevious && totalRepositories > 1 && (
          <button
            onClick={onPrevious}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 btn-icon group"
            title="Previous repository (Left arrow key)"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Repository Card */}
        <div className="flex-1 max-w-4xl">
          <RepositoryCard repository={repository} onBackToDiscovery={onBackToDiscovery} />
        </div>

        {/* Next Button */}
        {onNext && totalRepositories > 1 && (
          <button
            onClick={onNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 btn-icon group"
            title="Next repository (Right arrow key)"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default RepositoryDisplay;
