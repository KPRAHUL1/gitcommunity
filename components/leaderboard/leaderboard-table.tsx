'use client';

import { Trophy, Medal, Award, Star, GitPullRequest, AlertCircle, GitCommit, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { LeaderboardMember } from '@/types/leaderboard';

interface LeaderboardTableProps {
  members: LeaderboardMember[];
}

export function LeaderboardTable({ members }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-slate-500">#{rank}</span>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600';
      default:
        return 'bg-gradient-to-r from-slate-400 to-slate-600';
    }
  };

  if (members.length === 0) {
    return (
      <div className="text-center py-12">
        <Trophy className="h-12 w-12 text-slate-400 mx-auto mb-4" />
        <p className="text-slate-600 dark:text-slate-400">No leaderboard data available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top 3 Podium */}
      {members.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Second Place */}
          <Card className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-300 dark:border-gray-600">
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-2">
                <Medal className="h-8 w-8 text-gray-400" />
              </div>
              <Badge className="bg-gradient-to-r from-gray-300 to-gray-500 text-white mx-auto">
                2nd Place
              </Badge>
            </CardHeader>
            <CardContent className="text-center">
              <Avatar className="h-16 w-16 mx-auto mb-3 border-4 border-gray-300">
                <AvatarImage src={members[1].avatar_url} alt={members[1].name} />
                <AvatarFallback>{members[1].name[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-lg">{members[1].name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">@{members[1].login}</p>
              <div className="text-2xl font-bold text-gray-600 mt-2">{members[1].totalPoints} pts</div>
            </CardContent>
          </Card>

          {/* First Place */}
          <Card className="relative bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 border-2 border-yellow-400 dark:border-yellow-500 transform scale-105">
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-2">
                <Trophy className="h-10 w-10 text-yellow-500" />
              </div>
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white mx-auto">
                🏆 Champion
              </Badge>
            </CardHeader>
            <CardContent className="text-center">
              <Avatar className="h-20 w-20 mx-auto mb-3 border-4 border-yellow-400">
                <AvatarImage src={members[0].avatar_url} alt={members[0].name} />
                <AvatarFallback>{members[0].name[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-xl">{members[0].name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">@{members[0].login}</p>
              <div className="text-3xl font-bold text-yellow-600 mt-2">{members[0].totalPoints} pts</div>
            </CardContent>
          </Card>

          {/* Third Place */}
          <Card className="relative bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-800 dark:to-amber-900 border-2 border-amber-400 dark:border-amber-500">
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-2">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <Badge className="bg-gradient-to-r from-amber-400 to-amber-600 text-white mx-auto">
                3rd Place
              </Badge>
            </CardHeader>
            <CardContent className="text-center">
              <Avatar className="h-16 w-16 mx-auto mb-3 border-4 border-amber-400">
                <AvatarImage src={members[2].avatar_url} alt={members[2].name} />
                <AvatarFallback>{members[2].name[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-lg">{members[2].name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">@{members[2].login}</p>
              <div className="text-2xl font-bold text-amber-600 mt-2">{members[2].totalPoints} pts</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Full Leaderboard Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Community Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300">Rank</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300">Profile</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Open PRs</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Closed PRs</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Merged PRs</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Total PRs</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Open Issues</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Closed Issues</th>
                  <th className="pb-3 font-semibold text-slate-600 dark:text-slate-300 text-center">Total Points</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member, index) => (
                  <tr key={member.id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        {getRankIcon(member.rank)}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={member.avatar_url} alt={member.name} />
                          <AvatarFallback>{member.name[0]?.toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">{member.name}</div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">@{member.login}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        {member.contributions.openPRs}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="outline" className="text-red-600 border-red-200">
                        {member.contributions.closedPRs}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="outline" className="text-purple-600 border-purple-200">
                        {member.contributions.mergedPRs}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="secondary">
                        {member.contributions.totalPRs}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="outline" className="text-blue-600 border-blue-200">
                        {member.contributions.openIssues}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <Badge variant="outline" className="text-gray-600 border-gray-200">
                        {member.contributions.closedIssues}
                      </Badge>
                    </td>
                    <td className="py-4 text-center">
                      <div className="font-bold text-lg text-blue-600 dark:text-blue-400">
                        {member.totalPoints}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}