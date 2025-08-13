import React, { useState, useRef } from 'react';
import { 
  Upload, 
  FileText, 
  Check,
  X,
  Eye,
  Download,
  Loader2,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const ResumeUpload = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Mock extracted data
  const mockExtractedData = {
    personalInfo: {
      name: 'Alexander Petrov',
      email: 'a.petrov@email.com',
      phone: '+7 (999) 123-45-67',
      location: 'Moscow, Russia',
      title: 'Senior Software Developer'
    },
    experience: [
      {
        position: 'Senior Frontend Developer',
        company: 'TechCorp Solutions',
        duration: '2022 - Present',
        description: 'Lead development of responsive web applications using React, TypeScript, and modern CSS frameworks.'
      },
      {
        position: 'Frontend Developer',
        company: 'StartupXYZ',
        duration: '2020 - 2022',
        description: 'Developed user interfaces for mobile and web applications using Vue.js and React Native.'
      }
    ],
    skills: {
      technical: ['React', 'JavaScript', 'TypeScript', 'Python', 'Node.js', 'MongoDB', 'PostgreSQL', 'Docker'],
      soft: ['Team Leadership', 'Project Management', 'Problem Solving', 'Communication']
    },
    education: [
      {
        degree: 'Master of Computer Science',
        institution: 'Moscow State University',
        year: '2020'
      }
    ],
    languages: ['Russian (Native)', 'English (Fluent)', 'German (Basic)']
  };

  const handleFileUpload = (file) => {
    if (!file || file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size should be less than 10MB');
      return;
    }

    setUploadedFile(file);
    setIsProcessing(true);
    setUploadProgress(0);
    
    // Simulate upload and processing
    const simulateProcessing = async () => {
      const steps = [
        { progress: 20, message: 'Uploading file...' },
        { progress: 40, message: 'Extracting text from PDF...' },
        { progress: 60, message: 'Processing with AI...' },
        { progress: 80, message: 'Structuring data...' },
        { progress: 100, message: 'Processing complete!' }
      ];

      for (const step of steps) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUploadProgress(step.progress);
        toast.info(step.message);
      }

      setExtractedData(mockExtractedData);
      setIsProcessing(false);
      toast.success('Resume processed successfully!');
    };

    simulateProcessing();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setExtractedData(null);
    setUploadProgress(0);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg covist-gradient flex items-center justify-center">
          <Upload className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Upload</h1>
          <p className="text-gray-600">Upload and process PDF resumes with AI</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="space-y-6">
          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-green-600" />
                PDF Upload
              </CardTitle>
              <CardDescription>
                Upload your resume in PDF format for AI processing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!uploadedFile ? (
                <div
                  className={`upload-area p-8 rounded-lg text-center transition-all ${
                    isDragOver ? 'dragover' : ''
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Drop your PDF here
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Or click to browse and select a file
                  </p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="covist-button"
                  >
                    Choose File
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <div className="mt-4 text-xs text-gray-500">
                    Maximum file size: 10MB • Supported format: PDF
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* File Info */}
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-green-600" />
                      <div>
                        <div className="font-medium text-green-800">{uploadedFile.name}</div>
                        <div className="text-sm text-green-600">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={resetUpload}
                      disabled={isProcessing}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Progress */}
                  {isProcessing && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Processing...</span>
                        <span className="text-sm text-gray-600">{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="progress-bar" />
                    </div>
                  )}

                  {extractedData && (
                    <div className="flex items-center gap-2 p-3 bg-green-100 rounded-lg">
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-800">Processing Complete</span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Processing Features */}
          <Card className="covist-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-green-600" />
                AI Processing Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Text extraction from PDF</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Personal information parsing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Experience and skills extraction</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Education and certification parsing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Structured data generation</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {extractedData ? (
            <Card className="covist-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    Extracted Data
                  </span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button size="sm" className="covist-button">
                      <Download className="w-4 h-4 mr-2" />
                      Generate PDF
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>AI-extracted and structured resume data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal Info */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-2 block">
                    PERSONAL INFORMATION
                  </Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium ml-2">{extractedData.personalInfo.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Title:</span>
                      <span className="font-medium ml-2">{extractedData.personalInfo.title}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium ml-2">{extractedData.personalInfo.email}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium ml-2">{extractedData.personalInfo.location}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Skills */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-2 block">
                    TECHNICAL SKILLS
                  </Label>
                  <div className="flex flex-wrap gap-1">
                    {extractedData.skills.technical.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-green-100 text-green-800">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Experience */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-2 block">
                    WORK EXPERIENCE
                  </Label>
                  <div className="space-y-3">
                    {extractedData.experience.map((exp, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded border-l-4 border-green-400">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-medium text-gray-900">{exp.position}</span>
                          <span className="text-xs text-gray-500">{exp.duration}</span>
                        </div>
                        <div className="text-sm text-green-600 mb-2">{exp.company}</div>
                        <div className="text-sm text-gray-600">{exp.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Education */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-2 block">
                    EDUCATION
                  </Label>
                  <div className="space-y-2">
                    {extractedData.education.map((edu, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="font-medium">{edu.degree}</span>
                        <span className="text-gray-600">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="covist-card">
              <CardContent className="py-12 text-center">
                {isProcessing ? (
                  <div className="space-y-4">
                    <Loader2 className="w-8 h-8 text-green-600 mx-auto animate-spin" />
                    <h3 className="text-lg font-medium text-gray-900">Processing Resume</h3>
                    <p className="text-gray-600">AI is extracting and structuring your data...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <AlertCircle className="w-8 h-8 text-gray-400 mx-auto" />
                    <h3 className="text-lg font-medium text-gray-900">No Resume Uploaded</h3>
                    <p className="text-gray-600">Upload a PDF resume to see extracted data here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeUpload;