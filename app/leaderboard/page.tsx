'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Trophy, Users, TrendingUp, Award, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LeaderboardTable } from '@/components/leaderboard/leaderboard-table';
import { leaderboardApi } from '@/lib/leaderboard-api';
import type { LeaderboardMember } from '@/types/leaderboard';
import Link from 'next/link';

export default function LeaderboardPage() {
  const { data: session } = useSession();
  const [members, setMembers] = useState<LeaderboardMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [organization, setOrganization] = useState('');
  const [usernames, setUsernames] = useState('');

  // Sample data for demonstration
  const sampleMembers: LeaderboardMember[] = [
    {
      id: '1',
      login: 'sanskar1419',
      name: 'Sanskar Sharma',
      avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      html_url: 'https://github.com/sanskar1419',
      contributions: {
        openPRs: 3,
        closedPRs: 3,
        mergedPRs: 0,
        totalPRs: 6,
        openIssues: 8,
        closedIssues: 3,
        totalIssues: 11,
        commits: 45,
        reviews: 12,
      },
      totalPoints: 115,
      rank: 1,
      joinedAt: '2023-01-15T00:00:00Z',
      lastActive: '2024-01-15T00:00:00Z',
    },
    {
      id: '2',
      login: 'ShabanaShajk1987',
      name: 'Shabana Shaik',
      avatar_url: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      html_url: 'https://github.com/ShabanaShajk1987',
      contributions: {
        openPRs: 7,
        closedPRs: 1,
        mergedPRs: 0,
        totalPRs: 8,
        openIssues: 9,
        closedIssues: 1,
        totalIssues: 10,
        commits: 32,
        reviews: 8,
      },
      totalPoints: 100,
      rank: 2,
      joinedAt: '2023-02-20T00:00:00Z',
      lastActive: '2024-01-14T00:00:00Z',
    },
    {
      id: '3',
      login: 'bhav380-2',
      name: 'Bhavesh Patel',
      avatar_url: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      html_url: 'https://github.com/bhav380-2',
      contributions: {
        openPRs: 0,
        closedPRs: 5,
        mergedPRs: 1,
        totalPRs: 6,
        openIssues: 1,
        closedIssues: 2,
        totalIssues: 3,
        commits: 28,
        reviews: 5,
      },
      totalPoints: 95,
      rank: 3,
      joinedAt: '2023-03-10T00:00:00Z',
      lastActive: '2024-01-13T00:00:00Z',
    },
  ];

  useEffect(() => {
    setMembers(sampleMembers);
  }, []);

  const loadLeaderboard = async () => {
    if (!organization || !usernames) return;

    setLoading(true);
    try {
      const usernameList = usernames.split(',').map(u => u.trim()).filter(Boolean);
      const leaderboardData = await leaderboardApi.getLeaderboard(
        organization,
        usernameList,
        session?.accessToken
      );
      setMembers(leaderboardData);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalContributors = members.length;
  const totalPRs = members.reduce((sum, member) => sum + member.contributions.totalPRs, 0);
  const totalIssues = members.reduce((sum, member) => sum + member.contributions.totalIssues, 0);
  const totalPoints = members.reduce((sum, member) => sum + member.totalPoints, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  Community Leaderboard
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Celebrating our top contributors and their achievements
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Total Contributors
              </CardTitle>
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                {totalContributors}
              </div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                Active community members
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
                Total Pull Requests
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900 dark:text-green-100">
                {totalPRs}
              </div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                Community contributions
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                Total Issues
              </CardTitle>
              <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {totalIssues}
              </div>
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-2">
                Problems solved
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200 dark:border-amber-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-700 dark:text-amber-300">
                Total Points
              </CardTitle>
              <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-900 dark:text-amber-100">
                {totalPoints}
              </div>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
                Community score
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Load Custom Data */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Load Custom Leaderboard Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">GitHub Organization</label>
                <Input
                  placeholder="e.g., facebook, microsoft, google"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">GitHub Usernames (comma-separated)</label>
                <Input
                  placeholder="e.g., user1, user2, user3"
                  value={usernames}
                  onChange={(e) => setUsernames(e.target.value)}
                />
              </div>
            </div>
            <Button 
              onClick={loadLeaderboard}
              disabled={!organization || !usernames || loading}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              {loading ? 'Loading...' : 'Load Leaderboard'}
            </Button>
          </CardContent>
        </Card>

        {/* Scoring System */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Scoring System
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Badge className="bg-purple-500">15 pts</Badge>
                <span>Merged PR</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-500">10 pts</Badge>
                <span>Closed PR</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-500">8 pts</Badge>
                <span>Closed Issue</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-500">5 pts</Badge>
                <span>Open PR</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-orange-500">5 pts</Badge>
                <span>Code Review</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-cyan-500">3 pts</Badge>
                <span>Open Issue</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-gray-500">2 pts</Badge>
                <span>Commit</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <LeaderboardTable members={members} />
      </main>
    </div>
  );
}