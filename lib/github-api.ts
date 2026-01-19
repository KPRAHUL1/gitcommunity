import type { Repository, Issue, PullRequest, GitHubStats } from '@/types/github';

const GITHUB_API_BASE = 'https://api.github.com';

class GitHubAPI {
  private async fetchFromGitHub(endpoint: string): Promise<any> {
    const response = await fetch(`${GITHUB_API_BASE}${endpoint}`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        // Add your GitHub token here for higher rate limits
        // 'Authorization': `token ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`,
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getRepositories(org: string): Promise<Repository[]> {
    try {
      const repos = await this.fetchFromGitHub(`/orgs/${org}/repos?sort=updated&per_page=50`);
      return repos.map((repo: any) => ({
        id: repo.id,
        name: repo.name,
        full_name: repo.full_name,
        description: repo.description,
        html_url: repo.html_url,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        language: repo.language,
        open_issues_count: repo.open_issues_count,
        topics: repo.topics || [],
        updated_at: repo.updated_at,
        created_at: repo.created_at,
        owner: {
          login: repo.owner.login,
          avatar_url: repo.owner.avatar_url,
        },
        license: repo.license ? { name: repo.license.name } : null,
      }));
    } catch (error) {
      console.error('Error fetching repositories:', error);
      return [];
    }
  }

  async getIssues(org: string): Promise<Issue[]> {
    try {
      const issues = await this.fetchFromGitHub(`/search/issues?q=org:${org}+type:issue+state:open&sort=created&order=desc&per_page=50`);
      return issues.items.map((issue: any) => ({
        id: issue.id,
        number: issue.number,
        title: issue.title,
        body: issue.body || '',
        html_url: issue.html_url,
        state: issue.state,
        created_at: issue.created_at,
        updated_at: issue.updated_at,
        repository: issue.repository_url.split('/').slice(-1)[0],
        user: {
          login: issue.user.login,
          avatar_url: issue.user.avatar_url,
        },
        labels: issue.labels.map((label: any) => ({
          id: label.id,
          name: label.name,
          color: label.color,
          description: label.description,
        })),
        assignees: issue.assignees.map((assignee: any) => ({
          login: assignee.login,
          avatar_url: assignee.avatar_url,
        })),
        comments: issue.comments,
      }));
    } catch (error) {
      console.error('Error fetching issues:', error);
      return [];
    }
  }

  async getPullRequests(org: string): Promise<PullRequest[]> {
    try {
      const prs = await this.fetchFromGitHub(`/search/issues?q=org:${org}+type:pr+state:open&sort=created&order=desc&per_page=50`);
      return prs.items.map((pr: any) => ({
        id: pr.id,
        number: pr.number,
        title: pr.title,
        body: pr.body || '',
        html_url: pr.html_url,
        state: pr.state,
        created_at: pr.created_at,
        updated_at: pr.updated_at,
        repository: pr.repository_url.split('/').slice(-1)[0],
        user: {
          login: pr.user.login,
          avatar_url: pr.user.avatar_url,
        },
        draft: pr.draft || false,
        mergeable: null,
        additions: 0,
        deletions: 0,
        changed_files: 0,
        base: {
          ref: 'main',
        },
        head: {
          ref: 'feature',
        },
      }));
    } catch (error) {
      console.error('Error fetching pull requests:', error);
      return [];
    }
  }

  async getStats(org: string): Promise<GitHubStats> {
    try {
      const repos = await this.getRepositories(org);
      const issues = await this.getIssues(org);
      const prs = await this.getPullRequests(org);

      const languages: { [key: string]: number } = {};
      let totalStars = 0;
      let totalForks = 0;

      repos.forEach(repo => {
        totalStars += repo.stargazers_count;
        totalForks += repo.forks_count;
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
        }
      });

      return {
        totalRepositories: repos.length,
        totalIssues: issues.length,
        totalPullRequests: prs.length,
        totalStars,
        totalForks,
        languages,
        contributors: 0, // Would need additional API calls to get accurate count
      };
    } catch (error) {
      console.error('Error fetching stats:', error);
      return {
        totalRepositories: 0,
        totalIssues: 0,
        totalPullRequests: 0,
        totalStars: 0,
        totalForks: 0,
        languages: {},
        contributors: 0,
      };
    }
  }
}

export const githubApi = new GitHubAPI();