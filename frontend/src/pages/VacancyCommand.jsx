import React, { useState } from 'react';
import { 
  Briefcase, 
  Upload, 
  Wand2, 
  FileText,
  Download,
  Search,
  Eye,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

const VacancyCommand = () => {
  const [vacancyText, setVacancyText] = useState('');
  const [resumeData, setResumeData] = useState(null);
  const [adaptationProgress, setAdaptationProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [adaptedResume, setAdaptedResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');

  // Mock resume data
  const mockResumeData = {
    name: 'Alexander Petrov',
    position: 'Software Developer',
    experience: [
      'Senior Frontend Developer at TechCorp (2 years)',
      'Junior Developer at StartupXYZ (1.5 years)'
    ],
    skills: ['React', 'JavaScript', 'Python', 'Node.js', 'MongoDB'],
    projects: [
      'E-commerce Platform - React/Node.js',
      'Task Management App - Vue.js/Express'
    ]
  };

  const handleVacancySubmit = async () => {
    if (!vacancyText.trim()) {
      toast.error('Please enter vacancy text');
      return;
    }

    setIsProcessing(true);
    setAdaptationProgress(0);
    
    // Simulate processing steps
    const steps = [
      { progress: 20, message: 'Analyzing vacancy requirements...' },
      { progress: 40, message: 'Extracting key skills and requirements...' },
      { progress: 60, message: 'Adapting resume experience...' },
      { progress: 80, message: 'Optimizing skills section...' },
      { progress: 90, message: 'Generating cover letter...' },
      { progress: 100, message: 'Processing complete!' }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAdaptationProgress(step.progress);
      toast.info(step.message);
    }

    // Set mock adapted data
    setAdaptedResume({
      ...mockResumeData,
      adaptedSkills: ['React', 'JavaScript', 'Python', 'Node.js', 'MongoDB', 'TypeScript', 'REST APIs'],
      adaptedExperience: [
        'Senior Frontend Developer at TechCorp - Led development of responsive web applications using React and TypeScript',
        'Junior Developer at StartupXYZ - Built RESTful APIs and integrated third-party services'
      ]
    });

    setCoverLetter(`Dear Hiring Manager,

I am excited to apply for the ${vacancyText.includes('Python') ? 'Python Developer' : 'Software Developer'} position. With my experience in modern web technologies and passion for creating efficient solutions, I believe I would be a valuable addition to your team.

My background includes:
• 3+ years of software development experience
• Expertise in React, JavaScript, and Python
• Strong experience with database design and API development
• Proven track record of delivering high-quality projects on time

I am particularly drawn to this opportunity because of your focus on innovative technology solutions. I am confident that my skills and enthusiasm make me an ideal candidate for this role.

Thank you for considering my application.

Best regards,
Alexander Petrov`);

    setIsProcessing(false);
    toast.success('Resume adaptation completed!');
  };

  const mockVacancies = [
    'Python Developer - Remote position working with Django, PostgreSQL, and cloud technologies...',
    'Full Stack Developer - Join our team to build modern web applications using React, Node.js...',
    'Frontend Developer - We are looking for a skilled developer with experience in Vue.js, TypeScript...'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <Briefcase className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">/vacancy Command</h1>
          <p className="text-gray-600">Adapt resumes to specific job vacancies</p>
        </div>
      </div>

      <Tabs defaultValue="adapt" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="adapt">Adapt Resume</TabsTrigger>
          <TabsTrigger value="results">View Results</TabsTrigger>
        </TabsList>

        <TabsContent value="adapt" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vacancy Input */}
            <Card className="covist-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-green-600" />
                  Vacancy Text
                </CardTitle>
                <CardDescription>
                  Paste the job vacancy description for resume adaptation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="vacancy-text">Job Vacancy Description</Label>
                  <Textarea
                    id="vacancy-text"
                    placeholder="Paste the complete job vacancy text here..."
                    value={vacancyText}
                    onChange={(e) => setVacancyText(e.target.value)}
                    className="min-h-[200px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Quick Examples:</Label>
                  <div className="space-y-2">
                    {mockVacancies.map((vacancy, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => setVacancyText(vacancy)}
                        className="w-full text-left h-auto p-2"
                      >
                        <div className="truncate">{vacancy}</div>
                      </Button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleVacancySubmit}
                  disabled={isProcessing || !vacancyText.trim()}
                  className="w-full covist-button"
                >
                  {isProcessing ? (
                    <>
                      <Wand2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" />
                      Adapt Resume
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Current Resume Status */}
            <Card className="covist-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-600" />
                  Current Resume
                </CardTitle>
                <CardDescription>Resume data in session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockResumeData ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="font-medium">{mockResumeData.name}</span>
                    </div>
                    
                    <div>
                      <Label>Position:</Label>
                      <p className="text-sm text-gray-600">{mockResumeData.position}</p>
                    </div>
                    
                    <div>
                      <Label>Skills:</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {mockResumeData.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label>Experience:</Label>
                      <ul className="text-sm text-gray-600 mt-1 space-y-1">
                        {mockResumeData.experience.map((exp, index) => (
                          <li key={index}>• {exp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">No resume data in session</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Resume
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Processing Status */}
          {isProcessing && (
            <Card className="covist-card">
              <CardContent className="py-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Processing Resume Adaptation</span>
                    <span className="text-sm text-gray-600">{adaptationProgress}%</span>
                  </div>
                  <Progress value={adaptationProgress} className="progress-bar" />
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Wand2 className="w-4 h-4 animate-spin" />
                    AI is analyzing and adapting your resume...
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {adaptedResume ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Adapted Resume */}
              <Card className="covist-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Adapted Resume
                  </CardTitle>
                  <CardDescription>Resume optimized for the vacancy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <Label>Enhanced Skills:</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {adaptedResume.adaptedSkills.map((skill) => (
                          <Badge 
                            key={skill} 
                            variant="secondary" 
                            className={`text-xs ${
                              !mockResumeData.skills.includes(skill) 
                                ? 'bg-green-100 text-green-800 border-green-300' 
                                : ''
                            }`}
                          >
                            {skill}
                            {!mockResumeData.skills.includes(skill) && ' ✨'}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label>Adapted Experience:</Label>
                      <ul className="text-sm text-gray-600 mt-1 space-y-2">
                        {adaptedResume.adaptedExperience.map((exp, index) => (
                          <li key={index} className="p-2 bg-green-50 rounded border-l-4 border-green-400">
                            • {exp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="covist-button">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Cover Letter */}
              <Card className="covist-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Generated Cover Letter
                  </CardTitle>
                  <CardDescription>AI-generated personalized cover letter</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded border max-h-80 overflow-y-auto">
                    <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                      {coverLetter}
                    </pre>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="covist-button">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="covist-card">
              <CardContent className="py-12 text-center">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Results Yet</h3>
                <p className="text-gray-600">
                  Adapt your resume to a vacancy to see results here
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VacancyCommand;