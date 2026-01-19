'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { GitFork, Star, GitPullRequest, AlertCircle, Users, Search, Filter, ExternalLink, Calendar, User, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RepositoryList } from '@/components/repository-list';
import { IssueList } from '@/components/issue-list';
import { PullRequestList } from '@/components/pull-request-list';
import { StatsOverview } from '@/components/stats-overview';
import { githubApi } from '@/lib/github-api';
import type { Repository, Issue, PullRequest, GitHubStats } from '@/types/github';
import Link from 'next/link';

export default function Home() {
  const { data: session } = useSession();
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [pullRequests, setPullRequests] = useState<PullRequest[]>([]);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLabel, setFilterLabel] = useState('all');
  const [organization, setOrganization] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        if (organization) {
          const [reposData, issuesData, prsData, statsData] = await Promise.all([
            githubApi.getRepositories(organization),
            githubApi.getIssues(organization),
            githubApi.getPullRequests(organization),
            githubApi.getStats(organization)
          ]);
          
          setRepositories(reposData);
          setIssues(issuesData);
          setPullRequests(prsData);
          setStats(statsData);
        }
      } catch (error) {
        console.error('Error loading GitHub data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [organization]);

  const filteredData = {
    repositories: repositories.filter(repo => 
      repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    issues: issues.filter(issue => 
      (filterLabel === 'all' || issue.labels.some(label => label.name === filterLabel)) &&
      (issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       issue.repository?.toLowerCase().includes(searchTerm.toLowerCase()))
    ),
    pullRequests: pullRequests.filter(pr => 
      pr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pr.repository?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <GitFork className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Community Hub
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Discover and contribute to open source projects
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <Link href="/leaderboard">
                <Button variant="outline" className="flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  Leaderboard
                </Button>
              </Link>
              <Input
                placeholder="Enter GitHub organization..."
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full sm:w-64"
              />
              <Button 
                onClick={() => setOrganization(organization)}
                disabled={!organization}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                Load Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!organization ? (
          <div className="text-center py-20">
            <div className="max-w-2xl mx-auto">
              <GitFork className="h-24 w-24 text-slate-400 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                Welcome to your Community Hub
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Enter your GitHub organization name above to explore repositories, issues, and pull requests. 
                This dashboard helps community members discover contribution opportunities and track project activity.
              </p>
              
              {session && (
                <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={session.user.image || ''} alt={session.user.name || ''} />
                      <AvatarFallback>
                        {session.user.name?.[0]?.toUpperCase() || session.user.login?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">Welcome back, {session.user.name || session.user.login}!</span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Check out the <Link href="/leaderboard" className="underline font-medium">leaderboard</Link> to see your ranking and contributions.
                  </p>
                </div>
              )}

              <div className="grid md:grid-cols-3 gap-6 text-left">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Star className="h-8 w-8 text-yellow-500 mb-3" />
                    <h3 className="font-semibold mb-2">Repository Discovery</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Browse all community repositories with contribution stats
                    </p>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <AlertCircle className="h-8 w-8 text-green-500 mb-3" />
                    <h3 className="font-semibold mb-2">Issue Tracking</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Find good first issues and help wanted contributions
                    </p>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <GitPullRequest className="h-8 w-8 text-blue-500 mb-3" />
                    <h3 className="font-semibold mb-2">PR Management</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Track pull requests and community contributions
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        ) : loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading community data...</p>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            {stats && <StatsOverview stats={stats} />}

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="Search repositories, issues, and PRs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterLabel} onValueChange={setFilterLabel}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by label" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Issues</SelectItem>
                  <SelectItem value="good first issue">Good First Issue</SelectItem>
                  <SelectItem value="help wanted">Help Wanted</SelectItem>
                  <SelectItem value="bug">Bug</SelectItem>
                  <SelectItem value="enhancement">Enhancement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="repositories" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 md:w-auto md:grid-cols-3">
                <TabsTrigger value="repositories" className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Repositories ({filteredData.repositories.length})
                </TabsTrigger>
                <TabsTrigger value="issues" className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Issues ({filteredData.issues.length})
                </TabsTrigger>
                <TabsTrigger value="pull-requests" className="flex items-center gap-2">
                  <GitPullRequest className="h-4 w-4" />
                  Pull Requests ({filteredData.pullRequests.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="repositories" className="space-y-6">
                <RepositoryList repositories={filteredData.repositories} />
              </TabsContent>

              <TabsContent value="issues" className="space-y-6">
                <IssueList issues={filteredData.issues} />
              </TabsContent>

              <TabsContent value="pull-requests" className="space-y-6">
                <PullRequestList pullRequests={filteredData.pullRequests} />
              </TabsContent>
            </Tabs>
          </>
        )}
      </main>
    </div>
  );
}