import React, { useState } from 'react';
import { 
  Settings, 
  Users, 
  Bot, 
  Database,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Trash2,
  Eye,
  Edit
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const AdminPanel = () => {
  const [botStatus, setBotStatus] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Mock admin data
  const systemStats = {
    uptime: '15d 7h 23m',
    totalRequests: 15423,
    errorRate: 2.1,
    avgResponseTime: 1.2,
    activeConnections: 156
  };

  const users = [
    { 
      id: 1, 
      name: 'Alexander Petrov', 
      email: 'a.petrov@email.com',
      joinDate: '2024-01-10',
      resumesProcessed: 5,
      status: 'active',
      lastSeen: '2 mins ago'
    },
    { 
      id: 2, 
      name: 'Sarah Johnson', 
      email: 's.johnson@email.com',
      joinDate: '2024-01-12',
      resumesProcessed: 3,
      status: 'active',
      lastSeen: '1 hour ago'
    },
    { 
      id: 3, 
      name: 'Mike Chen', 
      email: 'm.chen@email.com',
      joinDate: '2024-01-08',
      resumesProcessed: 8,
      status: 'inactive',
      lastSeen: '2 days ago'
    }
  ];

  const botLogs = [
    { 
      id: 1, 
      timestamp: '2024-01-15 14:30:25', 
      level: 'INFO', 
      message: 'Resume processing completed successfully',
      user: 'alex_123' 
    },
    { 
      id: 2, 
      timestamp: '2024-01-15 14:28:12', 
      level: 'ERROR', 
      message: 'PDF parsing failed - corrupted file format',
      user: 'sarah_456' 
    },
    { 
      id: 3, 
      timestamp: '2024-01-15 14:25:45', 
      level: 'WARN', 
      message: 'API rate limit approaching for OpenAI',
      user: 'system' 
    },
    { 
      id: 4, 
      timestamp: '2024-01-15 14:22:18', 
      level: 'INFO', 
      message: 'New user registered via /start command',
      user: 'mike_789' 
    }
  ];

  const handleBotToggle = () => {
    setBotStatus(!botStatus);
    toast.info(botStatus ? 'Bot stopped' : 'Bot started');
  };

  const handleMaintenanceToggle = () => {
    setMaintenanceMode(!maintenanceMode);
    toast.info(maintenanceMode ? 'Maintenance mode disabled' : 'Maintenance mode enabled');
  };

  const getLogLevelColor = (level) => {
    switch (level) {
      case 'ERROR': return 'bg-red-100 text-red-800';
      case 'WARN': return 'bg-yellow-100 text-yellow-800';
      case 'INFO': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600">Bot management and system administration</p>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="covist-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Bot Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`status-indicator ${botStatus ? 'status-online' : 'status-offline'}`} />
                  <span className="font-medium">{botStatus ? 'Online' : 'Offline'}</span>
                </div>
              </div>
              <Bot className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Uptime</p>
                <p className="font-medium">{systemStats.uptime}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="font-medium">{systemStats.totalRequests.toLocaleString()}</p>
              </div>
              <Database className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Error Rate</p>
                <p className="font-medium">{systemStats.errorRate}%</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="covist-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="font-medium">{systemStats.activeConnections}</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="bot" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="bot">Bot Control</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="bot" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="covist-card">
              <CardHeader>
                <CardTitle>Bot Control</CardTitle>
                <CardDescription>Start, stop, and manage the Telegram bot</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="bot-toggle">Bot Status</Label>
                    <p className="text-sm text-gray-600">Enable or disable the bot</p>
                  </div>
                  <Switch
                    id="bot-toggle"
                    checked={botStatus}
                    onCheckedChange={handleBotToggle}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="maintenance-toggle">Maintenance Mode</Label>
                    <p className="text-sm text-gray-600">Put bot in maintenance mode</p>
                  </div>
                  <Switch
                    id="maintenance-toggle"
                    checked={maintenanceMode}
                    onCheckedChange={handleMaintenanceToggle}
                  />
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button className="w-full covist-button">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Restart Bot
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Database className="w-4 h-4 mr-2" />
                    Clear Cache
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Activity className="w-4 h-4 mr-2" />
                    View Performance
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="covist-card">
              <CardHeader>
                <CardTitle>Bot Statistics</CardTitle>
                <CardDescription>Current bot performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">247</div>
                    <div className="text-sm text-green-600">Commands/Hour</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">94.7%</div>
                    <div className="text-sm text-blue-600">Success Rate</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">1.2s</div>
                    <div className="text-sm text-purple-600">Avg Response</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-700">156</div>
                    <div className="text-sm text-orange-600">Active Users</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>View and manage bot users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Input placeholder="Search users..." className="flex-1" />
                  <Select defaultValue="all">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div>
                            <h4 className="font-medium">{user.name}</h4>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                          <Badge className={
                            user.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }>
                            {user.status}
                          </Badge>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                          <span>Joined: {user.joinDate}</span>
                          <span className="mx-2">•</span>
                          <span>{user.resumesProcessed} resumes processed</span>
                          <span className="mx-2">•</span>
                          <span>Last seen: {user.lastSeen}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
              <CardDescription>Bot activity and error logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {botLogs.map((log) => (
                  <div key={log.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    <Badge className={getLogLevelColor(log.level)} size="sm">
                      {log.level}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm">{log.message}</p>
                      <div className="text-xs text-gray-500 mt-1">
                        {log.timestamp} • {log.user}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Bot Settings</CardTitle>
              <CardDescription>Configure bot behavior and limits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="max-file-size">Max File Size (MB)</Label>
                    <Input id="max-file-size" type="number" defaultValue="10" />
                  </div>
                  <div>
                    <Label htmlFor="rate-limit">Rate Limit (requests/minute)</Label>
                    <Input id="rate-limit" type="number" defaultValue="60" />
                  </div>
                  <div>
                    <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                    <Input id="session-timeout" type="number" defaultValue="30" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="openai-model">OpenAI Model</Label>
                    <Select defaultValue="gpt-4">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt-4">GPT-4</SelectItem>
                        <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="max-tokens">Max Tokens</Label>
                    <Input id="max-tokens" type="number" defaultValue="2048" />
                  </div>
                  <div>
                    <Label htmlFor="temperature">Temperature</Label>
                    <Input id="temperature" type="number" step="0.1" defaultValue="0.7" />
                  </div>
                </div>
              </div>
              <Button className="covist-button">Save Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;