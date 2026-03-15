import React from 'react';
import { Briefcase, Bookmark, Bell, User, ChevronRight, Clock, CheckCircle2, XCircle, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_JOBS, MOCK_COMPANIES } from '../services/mockData';
import { Link } from 'react-router-dom';

export const StudentDashboard = () => {
  // Mock data for applications
  const applications = [
    { id: 'a1', jobId: 'j1', status: 'interviewing', date: '2024-03-10' },
    { id: 'a2', jobId: 'j2', status: 'pending', date: '2024-03-12' },
    { id: 'a3', jobId: 'j4', status: 'rejected', date: '2024-03-05' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
      case 'interviewing': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'hired': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, Jane!</h1>
          <p className="text-slate-600">Here's what's happening with your applications.</p>
        </div>
        <Link to="/jobs">
          <Button className="flex items-center">
            <Briefcase className="h-4 w-4 mr-2" />
            Browse New Jobs
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Stats & Applications */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Total</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">12</div>
                <div className="text-sm text-slate-500">Applications</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded">Active</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">5</div>
                <div className="text-sm text-slate-500">In Progress</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Bookmark className="h-5 w-5 text-emerald-600" />
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Saved</span>
                </div>
                <div className="text-2xl font-bold text-slate-900">8</div>
                <div className="text-sm text-slate-500">Bookmarked</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Recent Applications</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {applications.map((app) => {
                  const job = MOCK_JOBS.find(j => j.id === app.jobId);
                  const company = MOCK_COMPANIES.find(c => c.id === job?.companyId);
                  return (
                    <div key={app.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                          <Briefcase className="h-5 w-5 text-slate-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">{job?.title}</h3>
                          <p className="text-sm text-slate-500">{company?.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="hidden sm:block text-right">
                          <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Applied On</p>
                          <p className="text-sm font-medium text-slate-700">{app.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(app.status)}`}>
                          {app.status}
                        </span>
                        <ChevronRight className="h-5 w-5 text-slate-300" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-bold text-slate-900">Profile Strength</h2>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Completion</span>
                  <span className="font-bold text-blue-600">85%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-[85%]" />
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center text-sm text-emerald-600">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Resume uploaded
                </li>
                <li className="flex items-center text-sm text-emerald-600">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Skills added
                </li>
                <li className="flex items-center text-sm text-slate-400">
                  <XCircle className="h-4 w-4 mr-2" />
                  Portfolio link missing
                </li>
              </ul>
              <Button variant="outline" size="sm" className="w-full mt-6">
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-lg font-bold text-slate-900">Job Alerts</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-sm font-bold text-slate-900">Software Engineer</p>
                <p className="text-xs text-slate-500">3 new jobs today</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-sm font-bold text-slate-900">UI/UX Designer</p>
                <p className="text-xs text-slate-500">1 new job today</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full text-blue-600">
                Manage Alerts
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-100">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-600" />
                <h2 className="text-sm font-bold text-blue-900">Recent Email Alerts</h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-xs text-blue-800 bg-white/50 p-2 rounded border border-blue-100">
                <p className="font-bold">New Match: Frontend Developer</p>
                <p className="opacity-75">Sent 2 hours ago</p>
              </div>
              <div className="text-xs text-blue-800 bg-white/50 p-2 rounded border border-blue-100">
                <p className="font-bold">Application Update: TechCorp</p>
                <p className="opacity-75">Sent yesterday</p>
              </div>
              <Link to="/profile" className="block text-center text-xs font-bold text-blue-600 hover:underline pt-2">
                Notification Settings
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
