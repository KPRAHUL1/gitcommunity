'use client';

import { GitPullRequest, GitMerge, ExternalLink, Calendar, User, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { PullRequest } from '@/types/github';

interface PullRequestListProps {
  pullRequests: PullRequest[];
}

export function PullRequestList({ pullRequests }: PullRequestListProps) {
  const getStatusColor = (state: string, draft: boolean) => {
    if (draft) return 'bg-gray-500';
    switch (state) {
      case 'open': return 'bg-green-500';
      case 'merged': return 'bg-purple-500';
      case 'closed': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (state: string, draft: boolean) => {
    if (draft) return <FileText className="h-4 w-4" />;
    switch (state) {
      case 'open': return <GitPullRequest className="h-4 w-4" />;
      case 'merged': return <GitMerge className="h-4 w-4" />;
      case 'closed': return <GitPullRequest className="h-4 w-4" />;
      default: return <GitPullRequest className="h-4 w-4" />;
    }
  };

  const getStatusText = (state: string, draft: boolean) => {
    if (draft) return 'Draft';
    return state.charAt(0).toUpperCase() + state.slice(1);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  if (pullRequests.length === 0) {
    return (
      <div className="text-center py-12">
        <GitPullRequest className="h-12 w-12 text-slate-400 mx-auto mb-4" />
        <p className="text-slate-600 dark:text-slate-400">No pull requests found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pullRequests.map((pr) => (
        <Card key={pr.id} className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 bg-white dark:bg-slate-800">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {pr.repository}
                  </Badge>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    #{pr.number}
                  </span>
                  <Badge 
                    className={`text-white text-xs ${getStatusColor(pr.state, pr.draft)}`}
                  >
                    {getStatusIcon(pr.state, pr.draft)}
                    <span className="ml-1">{getStatusText(pr.state, pr.draft)}</span>
                  </Badge>
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-blue-600 transition-colors line-clamp-2">
                  {pr.title}
                </CardTitle>
                <div className="flex items-center gap-3 mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={pr.user.avatar_url} alt={pr.user.login} />
                      <AvatarFallback className="text-xs">{pr.user.login[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span>{pr.user.login}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{getTimeAgo(pr.created_at)}</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="flex-shrink-0 p-2"
                onClick={() => window.open(pr.html_url, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-3">
            {pr.body && (
              <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                {pr.body.substring(0, 200)}
                {pr.body.length > 200 && '...'}
              </p>
            )}

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                <span className="font-mono">
                  {pr.head.ref} → {pr.base.ref}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                {pr.additions > 0 && (
                  <span className="text-green-600 dark:text-green-400">+{pr.additions}</span>
                )}
                {pr.deletions > 0 && (
                  <span className="text-red-600 dark:text-red-400">-{pr.deletions}</span>
                )}
                {pr.changed_files > 0 && (
                  <span>{pr.changed_files} files</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}