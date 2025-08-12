import { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import RepositoryDisplay from './components/repository/RepositoryDisplay';
import ActionButtons from './components/common/ActionButtons';
import { Repository } from './types/repository';
import githubAPI from './services/github-api';

function App() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentRepository = repositories[currentIndex] || null;

  // Function to fetch initial batch of 20 repositories
  const fetchInitialRepositories = async () => {
    setInitialLoading(true);
    setError(null);
    
    try {
      const fetchedRepositories = await githubAPI.getRandomRepositoriesBatch(20);
      
      if (fetchedRepositories.length === 0) {
        setError('No repositories found. Please try again.');
        return;
      }
      
      setRepositories(fetchedRepositories);
      setCurrentIndex(0);
      
    } catch (error) {
      console.error('❌ Error fetching initial repositories:', error);
      setError('Failed to load repositories. Please check your connection and try again.');
    } finally {
      setInitialLoading(false);
    }
  };

  // Fetch repositories on component mount
  useEffect(() => {
    fetchInitialRepositories();
  }, []);

  // Function to go to next repository
  const goToNext = () => {
    if (repositories.length === 0) return;
    
    const nextIndex = (currentIndex + 1) % repositories.length;
    setCurrentIndex(nextIndex);
  };

  // Function to go to previous repository
  const goToPrevious = () => {
    if (repositories.length === 0) return;
    
    const prevIndex = currentIndex === 0 ? repositories.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
  };

  // Function to restart discovery (fetch new batch of 20 repositories)
  const restartDiscovery = async () => {
    await fetchInitialRepositories();
  };

  // Function to go back to first repository
  const backToDiscovery = () => {
    setCurrentIndex(0);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 md:px-6 py-4 md:py-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover amazing open source projects and ignite your passion for contribution
            </p>
          </div>

          <ActionButtons
            onGetRandom={restartDiscovery}
            onNextRepository={goToNext}
            onRefresh={restartDiscovery}
            loading={initialLoading}
            hasRepository={currentRepository !== null}
          />

          <RepositoryDisplay 
            repository={currentRepository}
            loading={initialLoading}
            error={error}
            onBackToDiscovery={backToDiscovery}
            onNext={goToNext}
            onPrevious={goToPrevious}
            currentIndex={currentIndex}
            totalRepositories={repositories.length}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
