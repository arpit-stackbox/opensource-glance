interface ErrorMessageProps {
  message: string;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="text-center py-16 md:py-20">
      <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200/50 rounded-3xl p-8 md:p-12 max-w-lg mx-auto shadow-lg">
        <div className="text-5xl md:text-6xl mb-6 md:mb-8 animate-bounce">⚠️</div>
        <h3 className="text-xl md:text-2xl font-bold text-red-800 mb-3 md:mb-4">
          Oops! Something went wrong
        </h3>
        <p className="text-red-600 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
          {message}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-semibold py-3 md:py-4 px-6 md:px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-sm md:text-base"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default ErrorMessage;
