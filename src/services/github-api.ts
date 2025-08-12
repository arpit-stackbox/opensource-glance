import axios, { AxiosInstance, AxiosError } from 'axios';
import { Repository, GitHubSearchResponse, FilterState } from '../types/repository';

class GitHubAPIService {
  private axiosInstance: AxiosInstance;
  private baseURL = 'https://api.github.com';
  private rateLimitInfo: {remaining: number, reset: Date} | null = null;
  
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Open-Source-Glance/1.0'
      }
    });

    // Request interceptor for rate limiting
    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (import.meta.env.DEV) {
          console.debug(`GitHub API Request: ${config.method?.toUpperCase()} ${config.url}`);
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.axiosInstance.interceptors.response.use(
      (response) => {
        const remaining = response.headers['x-ratelimit-remaining'];
        const resetTime = response.headers['x-ratelimit-reset'];
        
        // Store rate limit info from response headers
        if (remaining && resetTime) {
          this.rateLimitInfo = {
            remaining: parseInt(remaining),
            reset: new Date(parseInt(resetTime) * 1000)
          };
        }
        
        if (import.meta.env.DEV) {
          console.debug(`API Success. Rate limit remaining: ${remaining}`);
        }
        return response;
      },
      (error: AxiosError) => {
        this.handleAPIError(error);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Generate random search queries to get diverse repository results
   */
  private generateRandomSearchQueries(): string[] {
    const languages = ['javascript', 'python', 'java', 'typescript', 'go', 'rust', 'cpp', 'ruby', 'php', 'swift'];
    const topics = ['machine-learning', 'web-development', 'mobile', 'game-dev', 'cli', 'api', 'framework', 'library'];
    const starRanges = ['stars:>1000', 'stars:>5000', 'stars:>10000', 'stars:>500'];
    const miscQueries = ['good-first-issues:>0', 'help-wanted-issues:>0', 'archived:false'];

    const queries = [
      // Language-based queries
      ...languages.map(lang => `language:${lang} ${starRanges[Math.floor(Math.random() * starRanges.length)]}`),
      
      // Topic-based queries  
      ...topics.map(topic => `topic:${topic} stars:>100`),
      
      // Miscellaneous interesting queries
      ...miscQueries,
      
      // Combined queries
      'stars:>1000 forks:>100',
      'stars:>5000 pushed:>2023-01-01',
      'good-first-issues:>5 stars:>500',
      'license:mit stars:>1000',
      'is:template stars:>100'
    ];

    return queries;
  }

  /**
   * Build search query based on filters
   */
  private buildSearchQuery(filters?: FilterState): string {
    const queries: string[] = [];
    
    if (filters?.language) {
      queries.push(`language:${filters.language}`);
    }
    
    if (filters?.minStars && filters.minStars > 0) {
      queries.push(`stars:>=${filters.minStars}`);
    }
    
    if (filters?.topics && filters.topics.length > 0) {
      // Add first topic to search query
      queries.push(`topic:${filters.topics[0]}`);
    }
    
    if (filters?.license) {
      queries.push(`license:${filters.license}`);
    }
    
    // Always add some basic criteria for quality
    if (queries.length === 0) {
      queries.push('stars:>10'); // Minimum quality threshold
    }
    
    // Ensure we get active repositories
    queries.push('archived:false');
    
    return queries.join(' ');
  }

  /**
   * Search repositories with query
   */
  async searchRepositories(query: string, page: number = 1): Promise<Repository[]> {
    try {
      // Add random page selection for better diversity (GitHub limits to 1000 results)
      const randomPage = Math.floor(Math.random() * Math.min(10, 1000 / 30)) + 1;
      const searchPage = page === 1 ? randomPage : page;
      
      const response = await this.axiosInstance.get<GitHubSearchResponse>('/search/repositories', {
        params: {
          q: query,
          sort: 'stars', // Sort by stars for quality
          order: 'desc',
          page: searchPage,
          per_page: 50
        }
      });

      const repositories = response.data.items;
      
      // Validate and filter repositories
      return repositories
        .filter(repo => this.validateRepository(repo))
        .map(repo => this.normalizeRepository(repo));
        
    } catch (error) {
      console.error('Error searching repositories:', error);
      throw this.createUserFriendlyError(error);
    }
  }

  /**
   * Validate repository data
   */
  private validateRepository(repo: any): boolean {
    return (
      repo &&
      repo.id &&
      repo.name &&
      repo.full_name &&
      repo.html_url &&
      repo.owner &&
      repo.owner.login &&
      !repo.private // Ensure public repositories only
    );
  }

  /**
   * Normalize repository data to match our interface
   */
  private normalizeRepository(repo: any): Repository {
    const seed = repo.pushed_at || repo.updated_at || Date.now();
    const ogImage = `https://opengraph.githubassets.com/${encodeURIComponent(seed)}/${repo.full_name}`;
    return {
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description || null,
      html_url: repo.html_url,
      language: repo.language || null,
      stargazers_count: repo.stargazers_count || 0,
      forks_count: repo.forks_count || 0,
      open_issues_count: repo.open_issues_count || 0,
      updated_at: repo.updated_at || new Date().toISOString(),
      license: repo.license ? {
        key: repo.license.key,
        name: repo.license.name,
        spdx_id: repo.license.spdx_id
      } : null,
      topics: repo.topics || [],
      owner: {
        login: repo.owner.login,
        avatar_url: repo.owner.avatar_url || '',
        html_url: repo.owner.html_url,
        type: repo.owner.type
      },
      // New fields
      homepage: repo.homepage || null,
      created_at: repo.created_at || repo.updated_at || new Date().toISOString(),
      pushed_at: repo.pushed_at || repo.updated_at || new Date().toISOString(),
      default_branch: repo.default_branch || 'main',
      archived: !!repo.archived,
      watchers_count: repo.watchers_count ?? repo.subscribers_count ?? 0,
      open_graph_image_url: ogImage,
    };
  }

  /**
   * Handle API errors
   */
  private handleAPIError(error: AxiosError): void {
    if (error.response?.status === 403) {
      const resetTime = error.response.headers['x-ratelimit-reset'];
      const resetDate = new Date(parseInt(resetTime) * 1000);
      console.warn(`⚠️ GitHub API rate limit exceeded. Resets at: ${resetDate.toLocaleTimeString()}`);
    } else if (error.response?.status === 422) {
      console.warn('⚠️ GitHub API validation failed - invalid search query');
    } else {
      console.error('❌ GitHub API error:', error.message);
    }
  }

  /**
   * Create user-friendly error messages
   */
  private createUserFriendlyError(error: any): Error {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 403) {
        return new Error('GitHub API rate limit exceeded. Please try again in a few minutes.');
      } else if (error.response?.status === 422) {
        return new Error('Invalid search criteria. Please try different filters.');
      } else if (error.code === 'ENOTFOUND' || error.code === 'NETWORK_ERROR') {
        return new Error('Network error. Please check your internet connection.');
      }
    }
    
    return new Error('Unable to fetch repositories. Please try again later.');
  }

  /**
   * Get rate limit information (from cached response headers)
   */
  getRateLimitInfo(): {remaining: number, reset: Date} | null {
    return this.rateLimitInfo;
  }

  /**
   * Get a batch of random repositories
   */
  async getRandomRepositoriesBatch(count: number = 20, filters?: FilterState): Promise<Repository[]> {
    try {
      let searchQuery: string;
      
      if (filters && (filters.language || filters.minStars || filters.topics?.length || filters.license)) {
        // Use filtered search
        searchQuery = this.buildSearchQuery(filters);
      } else {
        // Use random search for discovery
        const randomQueries = this.generateRandomSearchQueries();
        searchQuery = randomQueries[Math.floor(Math.random() * randomQueries.length)];
      }
      
      // Fetch repositories using single API call (gets up to 50 repositories)
      const allRepositories = await this.searchRepositories(searchQuery);
      
      if (allRepositories.length === 0) {
        throw new Error('No repositories found matching the criteria');
      }
      
      // Shuffle the repositories array for better randomness
      const shuffledRepositories = [...allRepositories].sort(() => Math.random() - 0.5);
      
      // Return the requested number of repositories (up to what we fetched)
      const selectedRepositories = shuffledRepositories.slice(0, Math.min(count, shuffledRepositories.length));
      
      return selectedRepositories;
      
    } catch (error) {
      console.error('❌ Error fetching repository batch:', error);
      throw this.createUserFriendlyError(error);
    }
  }
}

// Export singleton instance
export const githubAPI = new GitHubAPIService();
export default githubAPI;
