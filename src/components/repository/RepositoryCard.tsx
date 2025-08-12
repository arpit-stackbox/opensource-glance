import { Repository } from '../../types/repository';
import { formatDate } from '../../utils/date-formatter';

interface RepositoryCardProps {
  repository: Repository;
  onBackToDiscovery?: () => void;
}

function RepositoryCard({ repository, onBackToDiscovery }: RepositoryCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      JavaScript: 'bg-yellow-400',
      TypeScript: 'bg-blue-400',
      Python: 'bg-green-400',
      Java: 'bg-orange-400',
      'C++': 'bg-pink-400',
      C: 'bg-gray-400',
      Go: 'bg-cyan-400',
      Rust: 'bg-orange-500',
      Ruby: 'bg-red-400',
      PHP: 'bg-indigo-400',
    };
    return colors[language || ''] || 'bg-gray-400';
  };

  return (
    <div className="card max-w-3xl mx-auto">
      {/* Foreground content */}
      <div>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between mb-3 md:mb-4 gap-2 md:gap-3">
          <div className="flex items-center space-x-3 md:space-x-4">
            <div className="relative">
              <img 
                src={repository.owner.avatar_url} 
                alt={`${repository.owner.login} avatar`}
                className="w-12 h-12 md:w-16 md:h-16 rounded-xl ring-2 ring-white shadow-md"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 md:w-6 md:h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-md">
                <svg className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div>
              <div className="flex flex-col md:flex-row md:items-center space-y-0.5 md:space-y-0 md:space-x-2 mb-1">
                <span className="text-slate-600 font-medium text-sm md:text-base dark:text-slate-300">{repository.owner.login}</span>
                <span className="text-slate-400 text-base md:text-lg hidden md:inline">/</span>
                <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 dark:from-slate-100 dark:to-blue-400 bg-clip-text text-transparent">{repository.name}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center space-y-1 md:space-y-0 md:space-x-3">
                <div className="flex items-center space-x-1.5">
                  <span className={`inline-block w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${getLanguageColor(repository.language)} shadow-sm`}></span>
                  <span className="text-slate-600 font-medium text-xs md:text-sm dark:text-slate-300">{repository.language || 'Unknown'}</span>
                </div>
                {repository.license && (
                  <div className="flex items-center space-x-1.5">
                    <svg className="w-3 h-3 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="text-slate-600 text-xs font-medium dark:text-slate-300">{repository.license.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <a 
            href={repository.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group text-xs md:text-sm self-center md:self-start px-4 py-2"
          >
            <span className="flex items-center gap-1.5">
              View on GitHub 
              <svg className="w-3 h-3 md:w-4 md:h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
        </div>

        {/* Description */}
        <div className="mb-4 md:mb-6">
          {/* Removed inline image preview to keep card compact; using background instead */}
          <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed font-medium">
            {repository.description || 'No description available.'}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {repository.homepage && (
              <a href={repository.homepage} target="_blank" rel="noopener noreferrer" className="status-badge">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m0 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"/></svg>
                Homepage
              </a>
            )}
            <span className="status-badge">Branch: {repository.default_branch}</span>
            {repository.archived && <span className="status-badge">Archived</span>}
            <span className="status-badge">Watchers: {repository.watchers_count.toLocaleString()}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
          <div className="flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-400/10 dark:to-amber-400/10 p-2 md:p-3 rounded-lg border border-yellow-200/50 dark:border-yellow-400/30">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-gradient-to-r from-yellow-400 to-amber-400 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">{formatNumber(repository.stargazers_count)}</div>
              <div className="text-slate-600 dark:text-slate-300 text-xs font-medium">Stars</div>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-400/10 dark:to-indigo-400/10 p-2 md:p-3 rounded-lg border border-blue-200/50 dark:border-blue-400/30">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">{formatNumber(repository.forks_count)}</div>
              <div className="text-slate-600 dark:text-slate-300 text-xs font-medium">Forks</div>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-400/10 dark:to-emerald-400/10 p-2 md:p-3 rounded-lg border border-green-200/50 dark:border-green-400/30">
            <div className="w-6 h-6 md:w-7 md:h-7 bg-gradient-to-r from-green-400 to-emerald-400 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">{formatNumber(repository.open_issues_count)}</div>
              <div className="text-slate-600 dark:text-slate-300 text-xs font-medium">Issues</div>
            </div>
          </div>
        </div>

        {/* Updated Date */}
        <div className="flex items-center justify-center space-x-2 mb-4 md:mb-6">
          <svg className="w-3 h-3 md:w-4 md:h-4 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-slate-600 dark:text-slate-300 font-medium text-xs md:text-sm">Updated {formatDate(repository.updated_at)}</span>
        </div>

        {/* Topics */}
        {repository.topics && repository.topics.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-700 dark:text-slate-200 mb-2">Topics:</h4>
            <div className="flex flex-wrap gap-1.5">
              {repository.topics.map((topic) => (
                <span 
                  key={topic}
                  className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-400/10 dark:text-blue-300 text-xs rounded-full font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {repository.owner.type} • Full name: {repository.full_name}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              ID: {repository.id}
            </div>
          </div>
          
          {/* Navigation Actions */}
          {onBackToDiscovery && (
            <div className="flex justify-center pt-2">
              <button
                onClick={onBackToDiscovery}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm transition-colors duration-200"
              >
                ← Back to Discovery
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RepositoryCard;
