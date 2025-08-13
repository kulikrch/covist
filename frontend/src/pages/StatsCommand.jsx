import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  FileText, 
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  Target,
  Award,
  Activity,
  Download
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const StatsCommand = () => {
  const [timeframe, setTimeframe] = useState('week');
  
  // Mock statistics data
  const stats = {
    overview: {
      totalUsers: 1247,
      activeUsers: 156,
      resumesProcessed: 342,
      successRate: 94.7,
      avgResponseTime: 1.2
    },
    daily: [
      { date: '2024-01-15', users: 23, resumes: 45, success: 96 },
      { date: '2024-01-14', users: 31, resumes: 52, success: 93 },
      { date: '2024-01-13', users: 28, resumes: 38, success: 95 },
      { date: '2024-01-12', users: 25, resumes: 41, success: 92 },
      { date: '2024-01-11', users: 33, resumes: 49, success: 97 },
      { date: '2024-01-10', users: 29, resumes: 44, success: 94 },
      { date: '2024-01-09', users: 27, resumes: 39, success: 96 }
    ],
    topSkills: [
      { skill: 'Python', count: 156, percentage: 45.6 },
      { skill: 'JavaScript', count: 134, percentage: 39.2 },
      { skill: 'React', count: 121, percentage: 35.4 },
      { skill: 'Node.js', count: 98, percentage: 28.7 },
      { skill: 'SQL', count: 87, percentage: 25.4 },
      { skill: 'Java', count: 76, percentage: 22.2 },
      { skill: 'TypeScript', count: 65, percentage: 19.0 },
      { skill: 'AWS', count: 54, percentage: 15.8 }
    ],
    industries: [
      { industry: 'Technology', count: 145, percentage: 42.4 },
      { industry: 'Finance', count: 67, percentage: 19.6 },
      { industry: 'Healthcare', count: 45, percentage: 13.2 },
      { industry: 'E-commerce', count: 38, percentage: 11.1 },
      { industry: 'Education', count: 28, percentage: 8.2 },
      { industry: 'Other', count: 19, percentage: 5.5 }
    ],
    commands: [
      { command: '/start', usage: 1247, percentage: 100 },
      { command: '/vacancy', usage: 342, percentage: 27.4 },
      { command: '/history', usage: 198, percentage: 15.9 },
      { command: '/stats', usage: 89, percentage: 7.1 }
    ]
  };

  const StatCard = ({ title, value, change, icon: Icon, color = 'green' }) => (
    <Card className="covist-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && (
              <div className={`flex items-center gap-1 mt-1 text-sm ${
                change > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{Math.abs(change)}%</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg bg-${color}-100 flex items-center justify-center`}>
            <Icon className={`w-6 h-6 text-${color}-600`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">/stats Command</h1>
            <p className="text-gray-600">Usage statistics and analytics dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Users"
          value={stats.overview.totalUsers.toLocaleString()}
          change={8.2}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Active Users"
          value={stats.overview.activeUsers}
          change={12.5}
          icon={Activity}
          color="green"
        />
        <StatCard
          title="Resumes Processed"
          value={stats.overview.resumesProcessed}
          change={15.3}
          icon={FileText}
          color="purple"
        />
        <StatCard
          title="Success Rate"
          value={`${stats.overview.successRate}%`}
          change={2.1}
          icon={Target}
          color="green"
        />
        <StatCard
          title="Avg Response Time"
          value={`${stats.overview.avgResponseTime}s`}
          change={-8.4}
          icon={Clock}
          color="orange"
        />
      </div>

      <Tabs defaultValue="activity" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="skills">Popular Skills</TabsTrigger>
          <TabsTrigger value="industries">Industries</TabsTrigger>
          <TabsTrigger value="commands">Bot Commands</TabsTrigger>
        </TabsList>

        <TabsContent value="activity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Activity */}
            <Card className="covist-card">
              <CardHeader>
                <CardTitle>Daily Activity (Last 7 Days)</CardTitle>
                <CardDescription>User activity and resume processing trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.daily.map((day, index) => (
                    <div key={day.date} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium">
                          {new Date(day.date).toLocaleDateString('ru-RU', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                        <div className="flex gap-4 text-gray-600">
                          <span>{day.users} users</span>
                          <span>{day.resumes} resumes</span>
                          <span className="text-green-600">{day.success}%</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Progress value={day.users * 2} className="h-2" />
                        <Progress value={day.resumes * 1.5} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card className="covist-card">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">User Engagement</span>
                      <span className="text-sm text-gray-600">73%</span>
                    </div>
                    <Progress value={73} className="progress-bar" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Processing Success Rate</span>
                      <span className="text-sm text-green-600">94.7%</span>
                    </div>
                    <Progress value={94.7} className="progress-bar" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">User Satisfaction</span>
                      <span className="text-sm text-gray-600">87%</span>
                    </div>
                    <Progress value={87} className="progress-bar" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Conversion Rate</span>
                      <span className="text-sm text-gray-600">27.4%</span>
                    </div>
                    <Progress value={27.4} className="progress-bar" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Most Popular Skills</CardTitle>
              <CardDescription>Skills mentioned most frequently in processed resumes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.topSkills.map((skill, index) => (
                  <div key={skill.skill} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-green-100 flex items-center justify-center">
                        <span className="text-sm font-bold text-green-800">{index + 1}</span>
                      </div>
                      <div>
                        <div className="font-medium">{skill.skill}</div>
                        <div className="text-sm text-gray-600">{skill.count} mentions</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-32">
                        <Progress value={skill.percentage} className="progress-bar" />
                      </div>
                      <span className="text-sm font-medium w-12 text-right">
                        {skill.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="industries" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Industry Distribution</CardTitle>
              <CardDescription>Industries where users are seeking positions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {stats.industries.map((industry, index) => (
                    <div key={industry.industry} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded ${
                          index === 0 ? 'bg-green-500' :
                          index === 1 ? 'bg-blue-500' :
                          index === 2 ? 'bg-purple-500' :
                          index === 3 ? 'bg-orange-500' :
                          index === 4 ? 'bg-pink-500' : 'bg-gray-500'
                        }`} />
                        <span className="font-medium">{industry.industry}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{industry.count}</div>
                        <div className="text-sm text-gray-600">{industry.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-green-200 to-blue-200 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800">
                        {stats.industries.reduce((sum, industry) => sum + industry.count, 0)}
                      </div>
                      <div className="text-sm text-gray-600">Total Positions</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commands" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Bot Command Usage</CardTitle>
              <CardDescription>Frequency of bot command usage</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {stats.commands.map((command) => (
                  <div key={command.command} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="font-mono text-green-700 border-green-300">
                          {command.command}
                        </Badge>
                        <span className="font-medium">{command.usage.toLocaleString()} uses</span>
                      </div>
                      <span className="text-sm text-gray-600">{command.percentage}%</span>
                    </div>
                    <Progress value={command.percentage} className="progress-bar" />
                  </div>
                ))}
                
                <div className="mt-8 p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-green-800">Command Insights</span>
                  </div>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• /start has 100% usage rate (all users begin here)</li>
                    <li>• 27.4% of users proceed to use /vacancy command</li>
                    <li>• History viewing is popular among return users</li>
                    <li>• Stats command usage indicates user engagement</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StatsCommand;