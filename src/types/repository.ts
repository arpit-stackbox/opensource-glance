export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  updated_at: string;
  license: License | null;
  topics: string[];
  owner: Owner;
  open_graph_image_url?: string; // Derived preview image
  homepage: string | null;
  created_at: string;
  pushed_at: string;
  default_branch: string;
  archived: boolean;
  watchers_count: number;
}

export interface Owner {
  login: string;
  avatar_url: string;
  html_url: string;
  type: 'User' | 'Organization';
}

export interface License {
  key: string;
  name: string;
  spdx_id: string;
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
}

// Filters used to build GitHub search queries
export interface FilterState {
  language?: string;
  minStars?: number;
  topics?: string[];
  license?: string;
}
