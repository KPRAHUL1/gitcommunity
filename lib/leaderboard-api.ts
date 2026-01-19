import type { LeaderboardMember, ContributionStats } from '@/types/leaderboard';

const GITHUB_API_BASE = 'https://api.github.com';

class LeaderboardAPI {
  private async fetchFromGitHub(endpoint: string, token?: string): Promise<any> {
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
    };

    if (token) {
      headers['Authorization'] = `token ${token}`;
    }

    const response = await fetch(`${GITHUB_API_BASE}${endpoint}`, { headers });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getUserContributions(username: string, org: string, token?: string): Promise<ContributionStats> {
    try {
      // Get user's PRs
      const prs = await this.fetchFromGitHub(
        `/search/issues?q=author:${username}+org:${org}+type:pr&per_page=100`,
        token
      );

      // Get user's issues
      const issues = await this.fetchFromGitHub(
        `/search/issues?q=author:${username}+org:${org}+type:issue&per_page=100`,
        token
      );

      // Calculate PR stats
      const pullRequests = {
        open: prs.items.filter((pr: any) => pr.state === 'open').length,
        closed: prs.items.filter((pr: any) => pr.state === 'closed' && !pr.pull_request?.merged_at).length,
        merged: prs.items.filter((pr: any) => pr.pull_request?.merged_at).length,
      };

      // Calculate issue stats
      const issueStats = {
        open: issues.items.filter((issue: any) => issue.state === 'open').length,
        closed: issues.items.filter((issue: any) => issue.state === 'closed').length,
      };

      return {
        pullRequests,
        issues: issueStats,
        commits: 0, // Would need additional API calls to get accurate commit count
        reviews: 0, // Would need additional API calls to get review count
      };
    } catch (error) {
      console.error('Error fetching user contributions:', error);
      return {
        pullRequests: { open: 0, closed: 0, merged: 0 },
        issues: { open: 0, closed: 0 },
        commits: 0,
        reviews: 0,
      };
    }
  }

  calculatePoints(stats: ContributionStats): number {
    const points = {
      mergedPR: 15,
      closedPR: 10,
      openPR: 5,
      closedIssue: 8,
      openIssue: 3,
      commit: 2,
      review: 5,
    };

    return (
      stats.pullRequests.merged * points.mergedPR +
      stats.pullRequests.closed * points.closedPR +
      stats.pullRequests.open * points.openPR +
      stats.issues.closed * points.closedIssue +
      stats.issues.open * points.openIssue +
      stats.commits * points.commit +
      stats.reviews * points.review
    );
  }

  async getLeaderboard(org: string, usernames: string[], token?: string): Promise<LeaderboardMember[]> {
    const members: LeaderboardMember[] = [];

    for (const username of usernames) {
      try {
        const [userInfo, contributions] = await Promise.all([
          this.fetchFromGitHub(`/users/${username}`, token),
          this.getUserContributions(username, org, token),
        ]);

        const totalPoints = this.calculatePoints(contributions);

        members.push({
          id: userInfo.id.toString(),
          login: userInfo.login,
          name: userInfo.name || userInfo.login,
          avatar_url: userInfo.avatar_url,
          html_url: userInfo.html_url,
          contributions: {
            openPRs: contributions.pullRequests.open,
            closedPRs: contributions.pullRequests.closed,
            mergedPRs: contributions.pullRequests.merged,
            totalPRs: contributions.pullRequests.open + contributions.pullRequests.closed + contributions.pullRequests.merged,
            openIssues: contributions.issues.open,
            closedIssues: contributions.issues.closed,
            totalIssues: contributions.issues.open + contributions.issues.closed,
            commits: contributions.commits,
            reviews: contributions.reviews,
          },
          totalPoints,
          rank: 0, // Will be set after sorting
          joinedAt: userInfo.created_at,
          lastActive: userInfo.updated_at,
        });
      } catch (error) {
        console.error(`Error fetching data for user ${username}:`, error);
      }
    }

    // Sort by points and assign ranks
    members.sort((a, b) => b.totalPoints - a.totalPoints);
    members.forEach((member, index) => {
      member.rank = index + 1;
    });

    return members;
  }
}

export const leaderboardApi = new LeaderboardAPI();