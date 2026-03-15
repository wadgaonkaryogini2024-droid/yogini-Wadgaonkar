import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Plus, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { JobType } from '../types';

export const PostJobPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    jobType: 'full-time' as JobType,
    salary: '',
    location: '',
    skillsRequired: [] as string[],
  });

  const [skillInput, setSkillInput] = React.useState('');

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!formData.skillsRequired.includes(skillInput.trim())) {
        setFormData(prev => ({
          ...prev,
          skillsRequired: [...prev.skillsRequired, skillInput.trim()]
        }));
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="bg-emerald-100 text-emerald-600 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Job Posted Successfully!</h1>
          <p className="text-slate-600 mb-8">Your job listing is now live and visible to students.</p>
          <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Post a New Job</h1>
        <p className="text-slate-600">Fill in the details below to find your next great hire.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="border-none shadow-lg">
          <CardHeader className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center">
              <Briefcase className="h-5 w-5 mr-2 text-blue-600" />
              Basic Information
            </h2>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <Input
              label="Job Title"
              placeholder="e.g. Senior Frontend Engineer"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Job Description</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none min-h-[200px]"
                placeholder="Describe the role, responsibilities, and requirements..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Job Type</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white"
                  value={formData.jobType}
                  onChange={(e) => setFormData({ ...formData, jobType: e.target.value as JobType })}
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="internship">Internship</option>
                  <option value="remote">Remote</option>
                  <option value="entry-level">Entry-level</option>
                </select>
              </div>
              
              <Input
                label="Location"
                placeholder="e.g. San Francisco, CA or Remote"
                icon={<MapPin className="h-4 w-4" />}
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>

            <Input
              label="Salary Range (Optional)"
              placeholder="e.g. $80k - $120k / yr"
              icon={<DollarSign className="h-4 w-4" />}
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            />
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg">
          <CardHeader className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center">
              <Plus className="h-5 w-5 mr-2 text-blue-600" />
              Skills & Requirements
            </h2>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Required Skills</label>
                <div className="relative">
                  <Input
                    placeholder="Type a skill and press Enter"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleAddSkill}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">Add at least 3 skills for better visibility.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.skillsRequired.map((skill) => (
                  <span 
                    key={skill}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-blue-400 hover:text-blue-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {formData.skillsRequired.length === 0 && (
                  <div className="text-sm text-slate-400 italic py-2">No skills added yet.</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end space-x-4">
          <Button 
            variant="ghost" 
            type="button" 
            onClick={() => navigate('/dashboard')}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            size="lg" 
            isLoading={isLoading}
            disabled={formData.skillsRequired.length === 0}
          >
            Post Job Listing
          </Button>
        </div>
      </form>
    </div>
  );
};
