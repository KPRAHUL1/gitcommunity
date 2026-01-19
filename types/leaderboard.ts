export interface LeaderboardMember {
  id: string;
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  contributions: {
    openPRs: number;
    closedPRs: number;
    mergedPRs: number;
    totalPRs: number;
    openIssues: number;
    closedIssues: number;
    totalIssues: number;
    commits: number;
    reviews: number;
  };
  totalPoints: number;
  rank: number;
  joinedAt: string;
  lastActive: string;
}

export interface ContributionStats {
  pullRequests: {
    open: number;
    closed: number;
    merged: number;
  };
  issues: {
    open: number;
    closed: number;
  };
  commits: number;
  reviews: number;
}