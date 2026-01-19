'use client';

import { Star, GitFork, AlertCircle, GitPullRequest, Code, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { GitHubStats } from '@/types/github';

interface StatsOverviewProps {
  stats: GitHubStats;
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const topLanguages = Object.entries(stats.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: 'bg-yellow-500',
      TypeScript: 'bg-blue-500',
      Python: 'bg-green-500',
      Java: 'bg-red-500',
      'C++': 'bg-purple-500',
      Go: 'bg-cyan-500',
      Rust: 'bg-orange-500',
      PHP: 'bg-indigo-500',
    };
    return colors[language] || 'bg-gray-500';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
            Repositories
          </CardTitle>
          <Code className="h-5 w-5 text-blue-600 dark:text-blue-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">
            {stats.totalRepositories}
          </div>
          <div className="flex flex-wrap gap-1 mt-3">
            {topLanguages.slice(0, 3).map(([language, count]) => (
              <Badge key={language} variant="secondary" className="text-xs">
                <div className={`w-2 h-2 rounded-full mr-1 ${getLanguageColor(language)}`} />
                {language}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
            Open Issues
          </CardTitle>
          <AlertCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-900 dark:text-green-100">
            {stats.totalIssues}
          </div>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">
            Ready for contributions
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
            Pull Requests
          </CardTitle>
          <GitPullRequest className="h-5 w-5 text-purple-600 dark:text-purple-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
            {stats.totalPullRequests}
          </div>
          <p className="text-xs text-purple-600 dark:text-purple-400 mt-2">
            Active contributions
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-amber-700 dark:text-amber-300">
            Community
          </CardTitle>
          <Star className="h-5 w-5 text-amber-600 dark:text-amber-400" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-amber-900 dark:text-amber-100">
            {stats.totalStars}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-amber-600 dark:text-amber-400">
            <Star className="h-3 w-3" />
            <span>{stats.totalStars} stars</span>
            <GitFork className="h-3 w-3 ml-1" />
            <span>{stats.totalForks} forks</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}