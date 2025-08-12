function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-16 md:py-20">
      <div className="flex flex-col items-center space-y-6 md:space-y-8">
        <div className="relative">
          {/* Outer ring */}
          <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-slate-200 rounded-full animate-spin"></div>
          {/* Inner gradient ring */}
          <div className="absolute inset-0 w-12 h-12 md:w-16 md:h-16 border-4 border-transparent border-t-blue-600 border-r-indigo-600 rounded-full animate-spin"></div>
          {/* Center dot */}
          <div className="absolute inset-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="text-center">
          <p className="text-slate-700 font-semibold text-base md:text-lg mb-2">Discovering amazing projects...</p>
          <p className="text-slate-500 text-sm md:text-base">Finding the best open source repositories</p>
        </div>
      </div>
    </div>
  );
}

export default LoadingSpinner;
