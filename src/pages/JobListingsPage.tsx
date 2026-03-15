import React from 'react';
import { Search, MapPin, Filter, Building2, Clock, DollarSign, ChevronRight, Briefcase, GraduationCap, Globe, Zap, Bookmark } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { MOCK_JOBS, MOCK_COMPANIES } from '../services/mockData';
import { Link } from 'react-router-dom';
import { JOB_TYPES } from '../constants';

const getJobTypeStyles = (type: string) => {
  switch (type.toLowerCase()) {
    case 'internship':
      return {
        classes: 'bg-purple-600 text-white border-purple-400',
        icon: <GraduationCap className="h-3 w-3 mr-1" />
      };
    case 'full-time':
      return {
        classes: 'bg-emerald-600 text-white border-emerald-400',
        icon: <Briefcase className="h-3 w-3 mr-1" />
      };
    case 'part-time':
      return {
        classes: 'bg-amber-500 text-white border-amber-300',
        icon: <Clock className="h-3 w-3 mr-1" />
      };
    case 'remote':
      return {
        classes: 'bg-blue-600 text-white border-blue-400',
        icon: <Globe className="h-3 w-3 mr-1" />
      };
    case 'entry-level':
      return {
        classes: 'bg-indigo-600 text-white border-indigo-400',
        icon: <Zap className="h-3 w-3 mr-1" />
      };
    default:
      return {
        classes: 'bg-slate-600 text-white border-slate-400',
        icon: <Briefcase className="h-3 w-3 mr-1" />
      };
  }
};

export const JobListingsPage = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [locationFilter, setLocationFilter] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<string[]>([]);
  const [savedJobIds, setSavedJobIds] = React.useState<string[]>([]);

  const toggleSaveJob = (e: React.MouseEvent, jobId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedJobIds(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = typeFilter.length === 0 || typeFilter.includes(job.jobType);
    
    return matchesSearch && matchesLocation && matchesType;
  });

  const toggleTypeFilter = (type: string) => {
    setTypeFilter(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Job Type</label>
                <div className="space-y-2">
                  {JOB_TYPES.map(type => (
                    <label key={type.value} className="flex items-center space-x-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        checked={typeFilter.includes(type.value)}
                        onChange={() => toggleTypeFilter(type.value)}
                      />
                      <span className="text-sm text-slate-600 group-hover:text-slate-900">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Salary Range</label>
                <select className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>Any Salary</option>
                  <option>$0 - $20k</option>
                  <option>$20k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k+</option>
                </select>
              </div>
            </div>
          </div>
          
          <Card className="bg-blue-600 text-white border-none">
            <CardContent className="p-6">
              <h4 className="font-bold mb-2">Get Job Alerts</h4>
              <p className="text-xs text-blue-100 mb-4">Receive notifications for new jobs matching your profile.</p>
              <Button variant="secondary" size="sm" className="w-full bg-white text-blue-600 hover:bg-blue-50">
                Turn on alerts
              </Button>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search job title or keywords" 
                className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="City, state, or remote" 
                className="w-full pl-10 pr-4 py-2 rounded-lg border-slate-200 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
            </div>
            <Button className="md:w-32">Search</Button>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-sm text-slate-500">
              Showing <span className="font-bold text-slate-900">{filteredJobs.length}</span> jobs
            </p>
            <select className="text-sm border-none bg-transparent font-medium text-slate-600 focus:ring-0 cursor-pointer">
              <option>Most Recent</option>
              <option>Highest Salary</option>
              <option>Most Relevant</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredJobs.map(job => {
              const company = MOCK_COMPANIES.find(c => c.id === job.companyId);
              return (
                <Link key={job.id} to={`/jobs/${job.id}`}>
                  <Card className="hover:border-blue-300 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                          {company?.logoUrl ? (
                            <img src={company.logoUrl} alt={company.name} className="h-full w-full object-cover rounded-lg" />
                          ) : (
                            <Building2 className="h-6 w-6 text-slate-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                  {job.title}
                                </h3>
                                <button 
                                  onClick={(e) => toggleSaveJob(e, job.id)}
                                  className={`p-1.5 rounded-full transition-all ${
                                    savedJobIds.includes(job.id) 
                                      ? 'bg-blue-50 text-blue-600' 
                                      : 'text-slate-300 hover:bg-slate-100 hover:text-slate-500'
                                  }`}
                                  title={savedJobIds.includes(job.id) ? "Remove from saved" : "Save job"}
                                >
                                  <Bookmark className={`h-4 w-4 ${savedJobIds.includes(job.id) ? 'fill-current' : ''}`} />
                                </button>
                              </div>
                              <p className="text-sm text-slate-600 font-medium">{company?.name}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2 shrink-0">
                              <span className={`flex items-center text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest border shadow-lg ${getJobTypeStyles(job.jobType).classes}`}>
                                {getJobTypeStyles(job.jobType).icon}
                                {job.jobType}
                              </span>
                              {job.salary && (
                                <div className="flex items-center gap-1.5 text-lg font-black text-emerald-400 bg-slate-900 px-4 py-2 rounded-xl border-2 border-slate-800 shadow-xl">
                                  <DollarSign className="h-5 w-5 text-emerald-400" />
                                  {job.salary}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="mt-4 flex flex-wrap gap-y-2 gap-x-4 text-sm text-slate-500">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {job.location}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              Posted 2 days ago
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {job.skillsRequired.map(skill => (
                              <span key={skill} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="hidden sm:flex items-center self-center">
                          <ChevronRight className="h-6 w-6 text-slate-300 group-hover:text-blue-500 transition-colors" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
            
            {filteredJobs.length === 0 && (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                <div className="bg-slate-100 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No jobs found</h3>
                <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
                <Button variant="outline" className="mt-6" onClick={() => {
                  setSearchTerm('');
                  setLocationFilter('');
                  setTypeFilter([]);
                }}>
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
