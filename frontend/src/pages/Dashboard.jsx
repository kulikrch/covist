import React, { useEffect, useState } from 'react';
import { 
  Users, 
  FileText, 
  Briefcase, 
  TrendingUp, 
  Upload,
  Search,
  Calendar,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 156,
    resumesProcessed: 342,
    jobsMatched: 89,
    successRate: 73
  });

  const [recentActivity] = useState([
    { 
      id: 1, 
      user: 'Alex Johnson', 
      action: 'Resume uploaded and processed', 
      time: '5 mins ago',
      status: 'success'
    },
    { 
      id: 2, 
      user: 'Sarah Smith', 
      action: 'Job search completed - 12 matches found', 
      time: '12 mins ago',
      status: 'success'
    },
    { 
      id: 3, 
      user: 'Mike Chen', 
      action: 'Cover letter generated for Python Developer role', 
      time: '23 mins ago',
      status: 'success'
    },
    { 
      id: 4, 
      user: 'Emma Davis', 
      action: 'Resume adaptation failed - format error', 
      time: '1 hour ago',
      status: 'error'
    },
    { 
      id: 5, 
      user: 'John Wilson', 
      action: 'Profile updated with new skills', 
      time: '2 hours ago',
      status: 'success'
    }
  ]);

  const quickActions = [
    {
      title: 'Upload Resume',
      description: 'Process new resume with AI',
      icon: Upload,
      path: '/resume-upload',
      color: 'bg-blue-500'
    },
    {
      title: 'Search Jobs',
      description: 'Find matching vacancies',
      icon: Search,
      path: '/job-search',
      color: 'bg-green-500'
    },
    {
      title: 'View History',
      description: 'Check recent activities',
      icon: Calendar,
      path: '/history',
      color: 'bg-purple-500'
    },
    {
      title: 'Bot Commands',
      description: 'Access bot functions',
      icon: Activity,
      path: '/start',
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome to CoVist Resume Bot Control Center</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <span className="status-indicator status-online"></span>
            System Online
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="covist-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-800">{stats.totalUsers}</div>
            <p className="text-xs text-gray-600">+12 from last month</p>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resumes Processed</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-800">{stats.resumesProcessed}</div>
            <p className="text-xs text-gray-600">+23 from last week</p>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jobs Matched</CardTitle>
            <Briefcase className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-800">{stats.jobsMatched}</div>
            <p className="text-xs text-gray-600">+8 from yesterday</p>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-800">{stats.successRate}%</div>
            <Progress value={stats.successRate} className="mt-2 progress-bar" />
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="covist-card lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-green-800">Quick Actions</CardTitle>
            <CardDescription>Common tasks and functions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path}>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start gap-3 h-auto p-4 hover:bg-green-50"
                  >
                    <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-sm text-gray-600">{action.description}</div>
                    </div>
                  </Button>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="covist-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-green-800">Recent Activity</CardTitle>
            <CardDescription>Latest bot interactions and user activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900">{activity.user}</p>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{activity.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;