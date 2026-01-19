'use client';

import { MessageSquare, ExternalLink, Calendar, User, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Issue } from '@/types/github';

interface IssueListProps {
  issues: Issue[];
}

export function IssueList({ issues }: IssueListProps) {
  const getLabelColor = (color: string) => {
    return {
      backgroundColor: `#${color}`,
      color: getBestTextColor(`#${color}`),
    };
  };

  const getBestTextColor = (hexColor: string) => {
    const rgb = parseInt(hexColor.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luma < 128 ? '#ffffff' : '#000000';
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

  if (issues.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageSquare className="h-12 w-12 text-slate-400 mx-auto mb-4" />
        <p className="text-slate-600 dark:text-slate-400">No issues found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {issues.map((issue) => (
        <Card key={issue.id} className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-500 bg-white dark:bg-slate-800">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {issue.repository}
                  </Badge>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    #{issue.number}
                  </span>
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-blue-600 transition-colors line-clamp-2">
                  {issue.title}
                </CardTitle>
                <div className="flex items-center gap-3 mt-2 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={issue.user.avatar_url} alt={issue.user.login} />
                      <AvatarFallback className="text-xs">{issue.user.login[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span>{issue.user.login}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{getTimeAgo(issue.created_at)}</span>
                  </div>
                  {issue.comments > 0 && (
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{issue.comments}</span>
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="flex-shrink-0 p-2"
                onClick={() => window.open(issue.html_url, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-3">
            {issue.body && (
              <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                {issue.body.substring(0, 200)}
                {issue.body.length > 200 && '...'}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {issue.labels.map((label) => (
                <Badge
                  key={label.id}
                  variant="secondary"
                  className="text-xs px-2 py-1 border-0"
                  style={getLabelColor(label.color)}
                >
                  <Tag className="h-3 w-3 mr-1" />
                  {label.name}
                </Badge>
              ))}
            </div>

            {issue.assignees.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">Assigned to:</span>
                <div className="flex -space-x-2">
                  {issue.assignees.slice(0, 3).map((assignee) => (
                    <Avatar key={assignee.login} className="h-6 w-6 border-2 border-white dark:border-slate-800">
                      <AvatarImage src={assignee.avatar_url} alt={assignee.login} />
                      <AvatarFallback className="text-xs">{assignee.login[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                  ))}
                  {issue.assignees.length > 3 && (
                    <div className="h-6 w-6 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-800 flex items-center justify-center">
                      <span className="text-xs text-slate-600 dark:text-slate-400">+{issue.assignees.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}