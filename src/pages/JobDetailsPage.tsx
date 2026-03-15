import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Building2, Clock, DollarSign, ArrowLeft, Share2, Bookmark, CheckCircle2, Globe } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { MOCK_JOBS, MOCK_COMPANIES } from '../services/mockData';
import { motion } from 'motion/react';

export const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isApplied, setIsApplied] = React.useState(false);
  const [isSaved, setIsSaved] = React.useState(false);

  const job = MOCK_JOBS.find(j => j.id === id);
  const company = MOCK_COMPANIES.find(c => c.id === job?.companyId);

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Job not found</h2>
        <Link to="/jobs">
          <Button>Back to Job Board</Button>
        </Link>
      </div>
    );
  }

  const handleApply = () => {
    setIsApplied(true);
    // Simulate application
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/jobs" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to all jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                  {company?.logoUrl ? (
                    <img src={company.logoUrl} alt={company.name} className="h-full w-full object-cover rounded-xl" />
                  ) : (
                    <Building2 className="h-8 w-8 text-slate-400" />
                  )}
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">{job.title}</h1>
                  <p className="text-blue-600 font-semibold">{company?.name}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className={isSaved ? 'text-blue-600 border-blue-200 bg-blue-50' : ''}
                  onClick={() => setIsSaved(!isSaved)}
                >
                  <Bookmark className={isSaved ? 'fill-current h-4 w-4 mr-2' : 'h-4 w-4 mr-2'} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-slate-100 mb-8">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Location</p>
                <div className="flex items-center text-sm font-medium text-slate-900">
                  <MapPin className="h-4 w-4 mr-1 text-slate-400" />
                  {job.location}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Job Type</p>
                <div className="flex items-center text-sm font-medium text-slate-900">
                  <Clock className="h-4 w-4 mr-1 text-slate-400" />
                  {job.jobType}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Salary</p>
                <div className="flex items-center text-sm font-medium text-slate-900">
                  <DollarSign className="h-4 w-4 mr-1 text-slate-400" />
                  {job.salary || 'Not specified'}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Date Posted</p>
                <div className="flex items-center text-sm font-medium text-slate-900">
                  <Clock className="h-4 w-4 mr-1 text-slate-400" />
                  2 days ago
                </div>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Job Description</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {job.description}
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4">Key Responsibilities</h3>
              <ul className="list-disc pl-5 text-slate-600 space-y-2 mb-8">
                <li>Collaborate with cross-functional teams to define and ship new features.</li>
                <li>Write clean, maintainable, and efficient code.</li>
                <li>Participate in code reviews and contribute to team knowledge sharing.</li>
                <li>Troubleshoot and debug issues in production and staging environments.</li>
              </ul>

              <h3 className="text-xl font-bold text-slate-900 mb-4">Required Skills</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {job.skillsRequired.map(skill => (
                  <span key={skill} className="bg-blue-50 text-blue-700 font-medium px-3 py-1 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
              {isApplied ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center text-emerald-700">
                  <CheckCircle2 className="h-5 w-5 mr-3" />
                  <span className="font-semibold">Application submitted successfully!</span>
                </div>
              ) : (
                <Button size="lg" className="w-full sm:w-auto px-12" onClick={handleApply}>
                  Apply Now
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-slate-900 mb-4">About the Company</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                  {company?.logoUrl ? (
                    <img src={company.logoUrl} alt={company.name} className="h-full w-full object-cover rounded" />
                  ) : (
                    <Building2 className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate">{company?.name}</p>
                  <p className="text-xs text-slate-500">{company?.industry}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-6 line-clamp-4">
                {company?.description}
              </p>
              <div className="space-y-3">
                <a href={company?.website} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-blue-600 hover:underline">
                  <Globe className="h-4 w-4 mr-2" />
                  Visit Website
                </a>
                <div className="flex items-center text-sm text-slate-600">
                  <Building2 className="h-4 w-4 mr-2" />
                  50-200 Employees
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 text-white border-none">
            <CardContent className="p-6">
              <h3 className="font-bold mb-2">Safety Tips</h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Never provide bank details or pay for a job application. If you suspect a scam, report it immediately.
              </p>
              <Button variant="ghost" size="sm" className="w-full text-slate-300 hover:text-white hover:bg-slate-800">
                Report this listing
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
