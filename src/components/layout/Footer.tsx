function Footer() {
  return (
    <footer className="bg-white/70 dark:bg-slate-900/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-t border-slate-200/60 dark:border-slate-700/60 mt-auto">
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-600 dark:text-slate-300 text-xs md:text-sm mb-2 md:mb-0">
            © 2024 Open Source Glance. Built with ❤️ for the open source community.
          </div>
          
          <div className="flex items-center space-x-4 text-xs md:text-sm">
            <a 
              href="https://github.com/yourusername/opensource-glance" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white transition-colors"
            >
              View Source
            </a>
            <a 
              href="https://github.com/yourusername/opensource-glance/issues" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white transition-colors"
            >
              Report Issue
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
