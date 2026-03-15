import React from 'react';
import { User, Mail, Phone, MapPin, GraduationCap, Link as LinkIcon, FileText, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { NotificationSettings } from '../components/profile/NotificationSettings';

export const ProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = React.useState(false);
  const [resumeName, setResumeName] = React.useState<string | null>(null);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setUploadError(null);

    if (!file) return;

    // Validation: PDF only
    if (file.type !== 'application/pdf') {
      setUploadError('Please upload a PDF file.');
      return;
    }

    // Validation: Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('File size must be less than 5MB.');
      return;
    }

    setResumeName(file.name);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
        <Button variant={isEditing ? 'primary' : 'outline'} onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Basics */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mx-auto mb-4">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
              <p className="text-sm text-slate-500 capitalize mb-4">{user?.role}</p>
              <div className="space-y-3 text-left">
                <div className="flex items-center text-sm text-slate-600">
                  <Mail className="h-4 w-4 mr-2 text-slate-400" />
                  {user?.email}
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Phone className="h-4 w-4 mr-2 text-slate-400" />
                  +1 (555) 000-0000
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                  San Francisco, CA
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-bold text-slate-900">Resume</h3>
            </CardHeader>
            <CardContent>
              <div className={`p-4 border-2 border-dashed rounded-xl text-center transition-colors ${uploadError ? 'border-red-200 bg-red-50' : 'border-slate-200'}`}>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept=".pdf" 
                  className="hidden" 
                />
                <FileText className={`h-8 w-8 mx-auto mb-2 ${resumeName ? 'text-blue-500' : 'text-slate-300'}`} />
                {resumeName ? (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-900 truncate px-2">{resumeName}</p>
                    <p className="text-xs text-slate-500">Ready to apply</p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 mb-4">Upload your latest resume (PDF, max 5MB)</p>
                )}
                
                {uploadError && (
                  <p className="text-xs text-red-600 mt-2 font-medium">{uploadError}</p>
                )}

                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={triggerUpload}
                >
                  {resumeName ? 'Replace Resume' : 'Upload New'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {user?.role === 'student' && <NotificationSettings />}
        </div>

        {/* Right Column - Details */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <h3 className="font-bold text-slate-900">Education</h3>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <div className="h-10 w-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                  <GraduationCap className="h-6 w-6 text-slate-400" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900">University of California, Berkeley</h4>
                      <p className="text-sm text-slate-600">B.S. in Computer Science</p>
                      <p className="text-xs text-slate-500">2020 - 2024</p>
                    </div>
                    {isEditing && <Button variant="ghost" size="sm" className="text-red-500"><Trash2 className="h-4 w-4" /></Button>}
                  </div>
                </div>
              </div>
              {isEditing && (
                <Button variant="outline" size="sm" className="w-full border-dashed">
                  <Plus className="h-4 w-4 mr-2" /> Add Education
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-bold text-slate-900">Skills</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Node.js', 'Python', 'UI Design', 'SQL'].map(skill => (
                  <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    {skill}
                    {isEditing && <button className="ml-2 hover:text-blue-900">×</button>}
                  </span>
                ))}
                {isEditing && (
                  <button className="px-3 py-1 rounded-full border border-dashed border-slate-300 text-slate-400 text-sm hover:border-blue-300 hover:text-blue-500 transition-colors">
                    + Add Skill
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-bold text-slate-900">Portfolio & Links</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center">
                  <LinkIcon className="h-4 w-4 mr-3 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">portfolio.me</span>
                </div>
                <a href="#" className="text-xs text-blue-600 hover:underline">Visit</a>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center">
                  <LinkIcon className="h-4 w-4 mr-3 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">github.com/janedoe</span>
                </div>
                <a href="#" className="text-xs text-blue-600 hover:underline">Visit</a>
              </div>
              {isEditing && (
                <Button variant="outline" size="sm" className="w-full border-dashed">
                  <Plus className="h-4 w-4 mr-2" /> Add Link
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
