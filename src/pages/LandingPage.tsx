import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, GraduationCap, Building2, ArrowRight, Star, CheckCircle2, Globe, Zap, Clock, DollarSign, Bookmark } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { motion } from 'motion/react';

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

export const LandingPage = () => {
  const [savedJobIds, setSavedJobIds] = React.useState<number[]>([]);

  const toggleSaveJob = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedJobIds(prev => 
      prev.includes(id) ? prev.filter(savedId => savedId !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6"
            >
              Kickstart your career with <span className="text-blue-600">CampusJobs</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 mb-10"
            >
              The #1 platform for students and fresh graduates to find internships, 
              part-time jobs, and entry-level roles at top companies.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-2 rounded-2xl shadow-xl border border-slate-100 flex flex-col md:flex-row gap-2 max-w-4xl mx-auto"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Job title, skills, or company" 
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-none focus:ring-0 text-slate-900"
                />
              </div>
              <div className="hidden md:block w-px bg-slate-200 my-2" />
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Location or Remote" 
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-none focus:ring-0 text-slate-900"
                />
              </div>
              <Button size="lg" className="rounded-xl px-8">
                Search Jobs
              </Button>
            </motion.div>
            
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-slate-500">
              <span className="flex items-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mr-1.5" /> 10k+ Active Jobs</span>
              <span className="flex items-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mr-1.5" /> 500+ Top Companies</span>
              <span className="flex items-center"><CheckCircle2 className="h-4 w-4 text-emerald-500 mr-1.5" /> Verified Listings</span>
            </div>
          </div>
        </div>
        
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50" />
      </section>

      {/* Featured Jobs */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Opportunities</h2>
              <p className="text-slate-600">Hand-picked roles from our top partners</p>
            </div>
            <Link to="/jobs" className="text-blue-600 font-semibold flex items-center hover:underline">
              View all jobs <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-3">
                      <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                        <Building2 className="h-6 w-6 text-slate-400" />
                      </div>
                      <button 
                        onClick={(e) => toggleSaveJob(e, i)}
                        className={`p-1.5 rounded-full transition-all ${
                          savedJobIds.includes(i) 
                            ? 'bg-blue-50 text-blue-600' 
                            : 'text-slate-300 hover:bg-slate-100 hover:text-slate-500'
                        }`}
                        title={savedJobIds.includes(i) ? "Remove from saved" : "Save job"}
                      >
                        <Bookmark className={`h-4 w-4 ${savedJobIds.includes(i) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className={`flex items-center text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest border shadow-lg ${getJobTypeStyles('internship').classes}`}>
                        {getJobTypeStyles('internship').icon}
                        Internship
                      </span>
                      <span className="flex items-center gap-1.5 text-lg font-black text-emerald-400 bg-slate-900 px-4 py-2 rounded-xl border-2 border-slate-800 shadow-xl">
                        <DollarSign className="h-5 w-5 text-emerald-400" />
                        $30 - $45 / hr
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Software Engineering Intern</h3>
                  <p className="text-slate-600 text-sm mb-4">TechCorp Inc. • San Francisco, CA</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">React</span>
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">TypeScript</span>
                    <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">Node.js</span>
                  </div>
                  <div className="flex justify-end items-center">
                    <Button variant="outline" size="sm">Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50k+</div>
              <div className="text-blue-100">Students Joined</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">12k+</div>
              <div className="text-blue-100">Jobs Posted</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8k+</div>
              <div className="text-blue-100">Successful Hires</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">What students say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-slate-50 border-none">
                <CardContent className="p-8">
                  <div className="flex text-yellow-400 mb-4">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6">
                    "CampusJobs helped me land my first internship at a top tech company. 
                    The process was so smooth and the platform is incredibly easy to use."
                  </p>
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <GraduationCap className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Alex Johnson</div>
                      <div className="text-xs text-slate-500">Computer Science Student</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to start your journey?</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of students who have already found their dream jobs. 
            Create your profile today and get discovered by top employers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto">I'm a Student</Button>
            </Link>
            <Link to="/signup?role=employer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-white border-white hover:bg-white hover:text-slate-900">
                I'm an Employer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
