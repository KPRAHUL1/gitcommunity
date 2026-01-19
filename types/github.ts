export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  open_issues_count: number;
  topics: string[];
  updated_at: string;
  created_at: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  license: {
    name: string;
  } | null;
}

export interface Issue {
  id: number;
  number: number;
  title: string;
  body: string;
  html_url: string;
  state: 'open' | 'closed';
  created_at: string;
  updated_at: string;
  repository?: string;
  user: {
    login: string;
    avatar_url: string;
  };
  labels: {
    id: number;
    name: string;
    color: string;
    description: string | null;
  }[];
  assignees: {
    login: string;
    avatar_url: string;
  }[];
  comments: number;
}

export interface PullRequest {
  id: number;
  number: number;
  title: string;
  body: string;
  html_url: string;
  state: 'open' | 'closed' | 'merged';
  created_at: string;
  updated_at: string;
  repository?: string;
  user: {
    login: string;
    avatar_url: string;
  };
  draft: boolean;
  mergeable: boolean | null;
  additions: number;
  deletions: number;
  changed_files: number;
  base: {
    ref: string;
  };
  head: {
    ref: string;
  };
}

export interface GitHubStats {
  totalRepositories: number;
  totalIssues: number;
  totalPullRequests: number;
  totalStars: number;
  totalForks: number;
  languages: { [key: string]: number };
  contributors: number;
}

export interface GitHubApiResponse<T> {
  data: T;
  status: number;
}