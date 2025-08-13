import React, { useState } from 'react';
import { 
  Bot, 
  Play, 
  Users, 
  Settings, 
  MessageCircle,
  ArrowRight,
  Sparkles,
  FileText,
  Search,
  BarChart
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

const StartCommand = () => {
  const [simulationMode, setSimulationMode] = useState('user');
  const [botResponse, setBotResponse] = useState('');
  
  const features = [
    {
      icon: FileText,
      title: 'PDF Resume Parsing',
      description: 'Upload and extract structured data from resumes'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Adaptation',
      description: 'Adapt resumes to specific job vacancies using OpenAI'
    },
    {
      icon: Search,
      title: 'Job Search Integration',
      description: 'Search hh.ru vacancies with intelligent queries'
    },
    {
      icon: BarChart,
      title: 'Analytics & History',
      description: 'Track usage and view generation history'
    }
  ];

  const handleStartBot = () => {
    setBotResponse(`🤖 *CoVist Resume Bot*

Привет! Я помогу вам с резюме и поиском работы.

*Доступные команды:*
• /vacancy - Адаптация резюме под вакансию
• /history - История ваших резюме
• /stats - Статистика использования

*Что я умею:*
✅ Парсить PDF резюме
✅ Адаптировать резюме под вакансии
✅ Генерировать PDF с LaTeX
✅ Искать вакансии на hh.ru
✅ Создавать сопроводительные письма

Загрузите PDF резюме или выберите команду для начала работы!`);
    toast.success('Bot /start command executed!');
  };

  const handleTestMessage = (message) => {
    toast.info(`Sending test message: ${message}`);
    setTimeout(() => {
      setBotResponse(`🤖 Test response: "${message}" received and processed successfully!`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <Play className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">/start Command</h1>
          <p className="text-gray-600">Bot initialization and welcome interface</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bot Simulation */}
        <div className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-green-600" />
                Bot Simulation
              </CardTitle>
              <CardDescription>Test the /start command functionality</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button 
                  onClick={handleStartBot}
                  className="covist-button flex-1"
                >
                  Execute /start
                </Button>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Ready
                </Badge>
              </div>
              
              {botResponse && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-800">Bot Response:</span>
                  </div>
                  <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                    {botResponse}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Test Messages */}
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Test Bot Interactions</CardTitle>
              <CardDescription>Send test messages to the bot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline"
                  onClick={() => handleTestMessage('/help')}
                  size="sm"
                >
                  /help
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleTestMessage('/about')}
                  size="sm"
                >
                  /about
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleTestMessage('Hello')}
                  size="sm"
                >
                  Hello
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleTestMessage('Upload PDF')}
                  size="sm"
                >
                  Upload PDF
                </Button>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Label htmlFor="custom-message">Custom Message</Label>
                <div className="flex gap-2">
                  <Input 
                    id="custom-message"
                    placeholder="Enter test message..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && e.target.value.trim()) {
                        handleTestMessage(e.target.value);
                        e.target.value = '';
                      }
                    }}
                  />
                  <Button 
                    size="icon"
                    onClick={(e) => {
                      const input = e.target.closest('.flex').querySelector('input');
                      if (input.value.trim()) {
                        handleTestMessage(input.value);
                        input.value = '';
                      }
                    }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Overview */}
        <div className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="text-green-800">Bot Features</CardTitle>
              <CardDescription>Core functionality available after /start</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex gap-3 p-3 rounded-lg border border-green-100 bg-green-50/50">
                      <div className="w-10 h-10 rounded-lg covist-gradient flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{feature.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Bot Statistics */}
          <Card className="covist-card">
            <CardHeader>
              <CardTitle>Bot Statistics</CardTitle>
              <CardDescription>Current bot performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Active Users</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    156 online
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Commands/Hour</span>
                  <span className="font-medium">247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="font-medium text-green-600">94.7%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Response Time</span>
                  <span className="font-medium">1.2s</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StartCommand;