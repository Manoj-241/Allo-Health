'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  Clock, 
  UserCheck, 
  AlertCircle,
  TrendingUp,
  Activity
} from 'lucide-react';
import Link from 'next/link';

interface DashboardStats {
  totalPatients: number;
  inQueue: number;
  todayAppointments: number;
  completedToday: number;
  waitingTime: string;
  activeStatus: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 45,
    inQueue: 8,
    todayAppointments: 32,
    completedToday: 24,
    waitingTime: '15 min',
    activeStatus: 'Normal'
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'Patient John Doe added to queue', time: '2 mins ago', type: 'queue' },
    { id: 2, action: 'Appointment scheduled for Sarah Wilson', time: '5 mins ago', type: 'appointment' },
    { id: 3, action: 'Dr. Smith marked available', time: '10 mins ago', type: 'doctor' },
    { id: 4, action: 'Patient Michael Brown completed consultation', time: '15 mins ago', type: 'completed' }
  ]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
    }
  }, [router]);

  const quickActions = [
    { 
      title: 'Add to Queue', 
      description: 'Add walk-in patient to queue',
      icon: Users,
      href: '/queue',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    { 
      title: 'Book Appointment', 
      description: 'Schedule new appointment',
      icon: Calendar,
      href: '/appointments',
      color: 'bg-green-500 hover:bg-green-600'
    },
    { 
      title: 'Manage Doctors', 
      description: 'Update doctor profiles',
      icon: UserCheck,
      href: '/doctors',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
          </div>
          <Badge variant={stats.activeStatus === 'Normal' ? 'default' : 'destructive'} className="px-3 py-1">
            <Activity className="w-4 h-4 mr-1" />
            {stats.activeStatus}
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Patients in Queue</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.inQueue}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last hour
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.todayAppointments}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedToday} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Wait Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.waitingTime}</div>
              <p className="text-xs text-muted-foreground">
                -5 min from yesterday
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.totalPatients}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last week
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Most common tasks for efficient patient management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {quickActions.map((action, index) => {
                    const IconComponent = action.icon;
                    return (
                      <Link key={index} href={action.href}>
                        <Card className="hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-blue-200">
                          <CardContent className="p-6">
                            <div className={`inline-flex items-center justify-center w-12 h-12 ${action.color} text-white rounded-lg mb-4`}>
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold mb-2">{action.title}</h3>
                            <p className="text-sm text-gray-600">{action.description}</p>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates from the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'queue' ? 'bg-blue-500' :
                      activity.type === 'appointment' ? 'bg-green-500' :
                      activity.type === 'doctor' ? 'bg-purple-500' : 'bg-gray-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}