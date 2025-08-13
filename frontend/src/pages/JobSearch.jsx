import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Clock,
  Building,
  ExternalLink,
  Filter,
  SlidersHorizontal,
  Briefcase,
  Star
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';

const JobSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [salary, setSalary] = useState([50000]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Mock search results
  const mockResults = [
    {
      id: 1,
      title: 'Senior Python Developer',
      company: 'TechCorp Solutions',
      location: 'Moscow, Russia',
      salary: '150,000 - 200,000 ₽',
      experience: '3-5 years',
      type: 'Full-time',
      remote: true,
      description: 'We are looking for a Senior Python Developer to join our team. Experience with Django, Flask, PostgreSQL required...',
      skills: ['Python', 'Django', 'PostgreSQL', 'REST API', 'Docker'],
      posted: '2 days ago',
      applicants: 15,
      rating: 4.8,
      url: 'https://hh.ru/vacancy/12345'
    },
    {
      id: 2,
      title: 'Frontend Developer (React)',
      company: 'StartupXYZ',
      location: 'Saint Petersburg, Russia',
      salary: '120,000 - 180,000 ₽',
      experience: '2-4 years',
      type: 'Full-time',
      remote: false,
      description: 'Join our growing team as a Frontend Developer. Strong React skills and modern JavaScript knowledge essential...',
      skills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'Git'],
      posted: '1 day ago',
      applicants: 8,
      rating: 4.5,
      url: 'https://hh.ru/vacancy/12346'
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'InnovateLab',
      location: 'Moscow, Russia',
      salary: '180,000 - 250,000 ₽',
      experience: '4-6 years',
      type: 'Full-time',
      remote: true,
      description: 'Full Stack Developer position requiring expertise in both frontend and backend technologies...',
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'AWS'],
      posted: '3 days ago',
      applicants: 23,
      rating: 4.9,
      url: 'https://hh.ru/vacancy/12347'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudTech Inc',
      location: 'Remote',
      salary: '200,000 - 300,000 ₽',
      experience: '5+ years',
      type: 'Full-time',
      remote: true,
      description: 'DevOps Engineer role focusing on AWS, Docker, and Kubernetes infrastructure management...',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
      posted: '4 days ago',
      applicants: 31,
      rating: 4.7,
      url: 'https://hh.ru/vacancy/12348'
    }
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a search query');
      return;
    }

    setIsSearching(true);
    setSearchResults([]);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setSearchResults(mockResults);
    setIsSearching(false);
    toast.success(`Found ${mockResults.length} job matches`);
  };

  const generateSmartQuery = (queryType) => {
    const queries = {
      basic: `${searchQuery || 'Software Developer'} ${location || 'Moscow'}`,
      advanced: `${searchQuery || 'Senior Developer'} ${experience || '3+ years'} remote ${location || 'Russia'}`,
      expert: `${searchQuery || 'Lead Developer'} ${experience || '5+ years'} ${salary[0] / 1000}k+ salary ${location || 'Moscow'} fintech`
    };
    
    setSearchQuery(queries[queryType]);
    toast.info(`Generated ${queryType} search query`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <Search className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Search</h1>
          <p className="text-gray-600">Search hh.ru vacancies with intelligent queries</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Search & Filters */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="text-sm">Search Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="search-query">Position/Keywords</Label>
                <Input
                  id="search-query"
                  placeholder="e.g., Python Developer"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., Moscow"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Experience Level</Label>
                <Select value={experience} onValueChange={setExperience}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Minimum Salary (₽)</Label>
                <div className="px-2">
                  <Slider
                    value={salary}
                    onValueChange={setSalary}
                    max={500000}
                    min={30000}
                    step={10000}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {salary[0].toLocaleString()} ₽
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleSearch} 
                disabled={isSearching}
                className="w-full covist-button"
              >
                {isSearching ? (
                  <>
                    <Search className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Search Jobs
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="text-sm">Smart Query Generator</CardTitle>
              <CardDescription>AI-generated search queries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start"
                onClick={() => generateSmartQuery('basic')}
              >
                <Star className="w-4 h-4 mr-2" />
                Basic Query
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start"
                onClick={() => generateSmartQuery('advanced')}
              >
                <Star className="w-4 h-4 mr-2" />
                Advanced Query
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start"
                onClick={() => generateSmartQuery('expert')}
              >
                <Star className="w-4 h-4 mr-2" />
                Expert Query
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-3 space-y-4">
          {/* Results Header */}
          {searchResults.length > 0 && (
            <Card className="covist-card">
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">
                    Found {searchResults.length} jobs matching your criteria
                  </span>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Sort
                    </Button>
                    <Button variant="outline" size="sm">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search Results */}
          {isSearching ? (
            <Card className="covist-card">
              <CardContent className="py-12 text-center">
                <Search className="w-8 h-8 text-green-600 mx-auto animate-spin mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Searching hh.ru</h3>
                <p className="text-gray-600">Finding the best job matches for you...</p>
              </CardContent>
            </Card>
          ) : searchResults.length === 0 ? (
            <Card className="covist-card">
              <CardContent className="py-12 text-center">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Start Your Job Search</h3>
                <p className="text-gray-600">Enter your search criteria and find your perfect job match</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {searchResults.map((job) => (
                <Card key={job.id} className="covist-card hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Job Info */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 hover:text-green-700 cursor-pointer">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Building className="w-4 h-4 text-gray-500" />
                              <span className="text-gray-700 font-medium">{job.company}</span>
                              <div className="flex items-center gap-1">
                                {[...Array(Math.floor(job.rating))].map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                ))}
                                <span className="text-sm text-gray-600 ml-1">{job.rating}</span>
                              </div>
                            </div>
                          </div>
                          <Badge className={job.remote ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                            {job.remote ? 'Remote' : 'Office'}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <DollarSign className="w-4 h-4" />
                            <span>{job.salary}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>{job.experience} • {job.posted}</span>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm line-clamp-2">
                          {job.description}
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {job.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{job.applicants} applicants</span>
                          <span>•</span>
                          <span>{job.type}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2 lg:w-32">
                        <Button size="sm" className="covist-button">
                          Apply Now
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View on hh.ru
                        </Button>
                        <Button variant="outline" size="sm">
                          Save Job
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobSearch;