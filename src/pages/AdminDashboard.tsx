import React from 'react';
import { Shield, Users, Building2, Briefcase, AlertTriangle, CheckCircle2, Trash2, BarChart3, Search } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const AdminDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 p-2 rounded-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Control Panel</h1>
            <p className="text-slate-600">Platform overview and management.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Full Analytics
          </Button>
        </div>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">+12%</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">12,482</div>
            <div className="text-sm text-slate-500">Total Users</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Building2 className="h-5 w-5 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">+5%</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">842</div>
            <div className="text-sm text-slate-500">Companies</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Briefcase className="h-5 w-5 text-purple-600" />
              <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">+18%</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">3,102</div>
            <div className="text-sm text-slate-500">Active Jobs</div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">Urgent</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">14</div>
            <div className="text-sm text-slate-500">Pending Approvals</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Companies */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Pending Company Approvals</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                      <Building2 className="h-6 w-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">FutureTech Solutions</h3>
                      <p className="text-sm text-slate-500">futuretech.example.com • Technology</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="text-red-600 border-red-100 hover:bg-red-50">Reject</Button>
                    <Button size="sm">Approve</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reported Jobs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Reported Job Listings</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                      <AlertTriangle className="h-6 w-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Work from Home Data Entry</h3>
                      <p className="text-sm text-slate-500 text-red-600 font-medium">Reason: Potential Scam</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Dismiss</Button>
                    <Button variant="danger" size="sm">Remove</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
