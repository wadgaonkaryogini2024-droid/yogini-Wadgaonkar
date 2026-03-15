import React from 'react';
import { Briefcase, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">CampusJobs</span>
            </div>
            <p className="text-sm text-slate-400">
              Connecting the next generation of talent with the world's best opportunities.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">For Students</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/jobs" className="hover:text-blue-400 transition-colors">Browse Jobs</a></li>
              <li><a href="/career-tips" className="hover:text-blue-400 transition-colors">Career Tips</a></li>
              <li><a href="/resume-builder" className="hover:text-blue-400 transition-colors">Resume Builder</a></li>
              <li><a href="/internships" className="hover:text-blue-400 transition-colors">Internships</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">For Employers</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/post-job" className="hover:text-blue-400 transition-colors">Post a Job</a></li>
              <li><a href="/hiring-solutions" className="hover:text-blue-400 transition-colors">Hiring Solutions</a></li>
              <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="/resources" className="hover:text-blue-400 transition-colors">Resources</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Mail className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} CampusJobs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
