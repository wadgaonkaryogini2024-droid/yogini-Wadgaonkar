import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, Briefcase, Eye, MoreVertical, Search, Filter, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_JOBS } from '../services/mockData';

export const EmployerDashboard = () => {
  // Mock data for employer's jobs
  const employerJobs = MOCK_JOBS.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Employer Dashboard</h1>
          <p className="text-slate-600">Manage your job listings and track applicants.</p>
        </div>
        <Link to="/post-job">
          <Button className="flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Post a New Job
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Active</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">8</div>
            <div className="text-sm text-slate-500">Open Positions</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-5 w-5 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Total</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">142</div>
            <div className="text-sm text-slate-500">Applicants</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Eye className="h-5 w-5 text-purple-600" />
              <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">Views</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">2.4k</div>
            <div className="text-sm text-slate-500">Job Views</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="h-5 w-5 text-orange-600" />
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">Hired</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">12</div>
            <div className="text-sm text-slate-500">Successful Hires</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Jobs Table */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Your Job Listings</h2>
              <div className="flex gap-2">
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search jobs..." 
                    className="pl-9 pr-4 py-1.5 text-sm rounded-lg border-slate-200 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-y border-slate-100">
                    <tr>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Job Title</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Applicants</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Posted Date</th>
                      <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {employerJobs.map((job) => (
                      <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900">{job.title}</div>
                          <div className="text-xs text-slate-500">{job.jobType} • {job.location}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="font-bold text-slate-900">24</div>
                          <div className="text-[10px] text-blue-600 font-bold uppercase">8 New</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          Mar 12, 2024
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1 hover:bg-slate-200 rounded transition-colors">
                            <MoreVertical className="h-5 w-5 text-slate-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Applicants Sidebar */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-bold text-slate-900">Recent Applicants</h2>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        JD
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">John Doe</p>
                        <p className="text-xs text-slate-500">Applied for Software Intern</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-slate-100 text-center">
                <Button variant="ghost" size="sm" className="text-blue-600 text-xs">View All Applicants</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-50 border-dashed border-2 border-slate-200">
            <CardContent className="p-8 text-center">
              <div className="bg-white h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <Plus className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Need more talent?</h3>
              <p className="text-xs text-slate-500 mb-6">Featured jobs get 5x more applicants on average.</p>
              <Button size="sm" className="w-full">Upgrade to Pro</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
