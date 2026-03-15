import React from 'react';
import { Bell, Mail, Clock, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { NotificationPreferences } from '../../types';

export const NotificationSettings = () => {
  const [prefs, setPrefs] = React.useState<NotificationPreferences>({
    emailAlerts: true,
    newJobs: true,
    applicationUpdates: true,
    marketingEmails: false,
    frequency: 'instant',
  });
  const [isSaving, setIsSaving] = React.useState(false);
  const [showSaved, setShowSaved] = React.useState(false);

  const handleToggle = (key: keyof Omit<NotificationPreferences, 'frequency'>) => {
    setPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    }, 8000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-blue-600" />
          <h3 className="font-bold text-slate-900">Email Notifications</h3>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label className="text-sm font-semibold text-slate-900">Master Email Alerts</label>
              <p className="text-xs text-slate-500">Enable or disable all email notifications</p>
            </div>
            <button
              onClick={() => handleToggle('emailAlerts')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${prefs.emailAlerts ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${prefs.emailAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          <div className={`space-y-4 pt-4 border-t border-slate-100 transition-opacity ${prefs.emailAlerts ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <label className="text-sm font-medium text-slate-700">New Job Matches</label>
                </div>
                <p className="text-xs text-slate-500">Get notified when jobs match your skills</p>
              </div>
              <input
                type="checkbox"
                checked={prefs.newJobs}
                onChange={() => handleToggle('newJobs')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-slate-400" />
                  <label className="text-sm font-medium text-slate-700">Application Updates</label>
                </div>
                <p className="text-xs text-slate-500">Status changes for your active applications</p>
              </div>
              <input
                type="checkbox"
                checked={prefs.applicationUpdates}
                onChange={() => handleToggle('applicationUpdates')}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <label className="text-sm font-medium text-slate-700">Notification Frequency</label>
              </div>
              <select
                value={prefs.frequency}
                onChange={(e) => setPrefs(prev => ({ ...prev, frequency: e.target.value as any }))}
                className="w-full rounded-lg border-slate-200 text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="instant">Instant (As they happen)</option>
                <option value="daily">Daily Digest</option>
                <option value="weekly">Weekly Summary</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between">
          <Button size="sm" onClick={handleSave} isLoading={isSaving}>
            Save Preferences
          </Button>
          {showSaved && (
            <span className="text-xs text-emerald-600 font-medium animate-in fade-in slide-in-from-right-2">
              Settings saved!
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
