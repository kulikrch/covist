import React, { useState } from 'react';
import { 
  History, 
  FileText, 
  Calendar,
  Download,
  Eye,
  Search,
  Filter,
  Clock,
  Briefcase,
  User
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const HistoryCommand = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Mock history data
  const historyData = [
    {
      id: 1,
      user: 'Alexander Petrov',
      type: 'resume_adaptation',
      title: 'Python Developer Resume',
      company: 'TechCorp Solutions',
      position: 'Senior Python Developer',
      date: '2024-01-15T10:30:00Z',
      status: 'completed',
      vacancyPreview: 'We are looking for a Senior Python Developer with 3+ years experience in Django, Flask, and PostgreSQL...',
      downloads: 3,
      adaptations: ['Added Django expertise', 'Enhanced PostgreSQL skills', 'Updated project descriptions']
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      type: 'resume_generation',
      title: 'Frontend Developer Resume',
      company: 'StartupXYZ',
      position: 'React Developer',
      date: '2024-01-14T15:45:00Z',
      status: 'completed',
      vacancyPreview: 'Join our dynamic team as a React Developer. We need someone skilled in modern JavaScript frameworks...',
      downloads: 1,
      adaptations: ['Highlighted React experience', 'Added modern JS skills', 'Enhanced portfolio projects']
    },
    {
      id: 3,
      user: 'Mike Chen',
      type: 'cover_letter',
      title: 'Full Stack Developer Application',
      company: 'InnovateLab',
      position: 'Full Stack Engineer',
      date: '2024-01-13T09:15:00Z',
      status: 'completed',
      vacancyPreview: 'Full Stack Engineer position requiring expertise in both frontend and backend technologies...',
      downloads: 2,
      adaptations: ['Balanced frontend/backend skills', 'Added cloud experience', 'Emphasized problem-solving']
    },
    {
      id: 4,
      user: 'Emma Wilson',
      type: 'resume_adaptation',
      title: 'DevOps Engineer Resume',
      company: 'CloudTech Inc',
      position: 'DevOps Specialist',
      date: '2024-01-12T14:20:00Z',
      status: 'processing',
      vacancyPreview: 'DevOps Specialist role focusing on AWS, Docker, and Kubernetes infrastructure management...',
      downloads: 0,
      adaptations: ['Adding AWS certifications', 'Docker containerization focus', 'Kubernetes orchestration']
    },
    {
      id: 5,
      user: 'John Davis',
      type: 'resume_generation',
      title: 'Data Scientist Resume',
      company: 'DataFlow Analytics',
      position: 'Senior Data Scientist',
      date: '2024-01-11T11:30:00Z',
      status: 'completed',
      vacancyPreview: 'Senior Data Scientist position requiring expertise in Python, machine learning, and statistical analysis...',
      downloads: 4,
      adaptations: ['Enhanced ML algorithms section', 'Added statistical modeling', 'Python data science focus']
    }
  ];

  const filteredData = historyData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getTypeColor = (type) => {
    switch (type) {
      case 'resume_adaptation': return 'bg-blue-100 text-blue-800';
      case 'resume_generation': return 'bg-green-100 text-green-800';
      case 'cover_letter': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <History className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">/history Command</h1>
          <p className="text-gray-600">View recent resume adaptations and generated documents</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="covist-card">
        <CardHeader>
          <CardTitle>Filter & Search</CardTitle>
          <CardDescription>Find specific resume adaptations and generations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by title, company, or position..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="resume_adaptation">Resume Adaptation</SelectItem>
                  <SelectItem value="resume_generation">Resume Generation</SelectItem>
                  <SelectItem value="cover_letter">Cover Letter</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="downloads">Downloads</SelectItem>
                  <SelectItem value="company">Company</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <div className="space-y-4">
        {filteredData.length === 0 ? (
          <Card className="covist-card">
            <CardContent className="py-12 text-center">
              <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No History Found</h3>
              <p className="text-gray-600">No resume adaptations match your search criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredData.map((item) => (
            <Card key={item.id} className="covist-card">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  {/* Main Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs bg-green-100 text-green-800">
                              {item.user.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-gray-600">{item.user}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getTypeColor(item.type)}>
                          {item.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Briefcase className="w-4 h-4" />
                          <span>{item.company}</span>
                        </div>
                        <div className="text-sm font-medium text-gray-900 mt-1">
                          {item.position}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{formatDate(item.date)}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {item.downloads} downloads
                        </div>
                      </div>
                    </div>

                    {/* Vacancy Preview */}
                    <div className="bg-gray-50 p-3 rounded border">
                      <Label className="text-xs font-medium text-gray-700 mb-1 block">
                        VACANCY PREVIEW:
                      </Label>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {item.vacancyPreview}
                      </p>
                    </div>

                    {/* Adaptations */}
                    {item.adaptations && (
                      <div>
                        <Label className="text-xs font-medium text-gray-700 mb-2 block">
                          KEY ADAPTATIONS:
                        </Label>
                        <div className="flex flex-wrap gap-1">
                          {item.adaptations.map((adaptation, index) => (
                            <Badge 
                              key={index} 
                              variant="outline" 
                              className="text-xs bg-green-50 border-green-200 text-green-700"
                            >
                              {adaptation}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 lg:w-32">
                    <Button size="sm" className="covist-button">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    {item.type === 'resume_adaptation' && (
                      <Button variant="outline" size="sm">
                        <FileText className="w-4 h-4 mr-2" />
                        Re-adapt
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Summary Stats */}
      <Card className="covist-card">
        <CardHeader>
          <CardTitle>History Summary</CardTitle>
          <CardDescription>Overview of resume generation activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {historyData.filter(item => item.type === 'resume_adaptation').length}
              </div>
              <div className="text-sm text-gray-600">Resume Adaptations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {historyData.filter(item => item.type === 'resume_generation').length}
              </div>
              <div className="text-sm text-gray-600">Resume Generations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {historyData.filter(item => item.type === 'cover_letter').length}
              </div>
              <div className="text-sm text-gray-600">Cover Letters</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {historyData.reduce((sum, item) => sum + item.downloads, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Downloads</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HistoryCommand;