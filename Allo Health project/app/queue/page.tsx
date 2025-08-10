'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Plus, 
  Clock, 
  User, 
  Phone, 
  AlertCircle,
  CheckCircle,
  Users,
  RefreshCw
} from 'lucide-react';

interface QueuePatient {
  id: number;
  queueNumber: number;
  name: string;
  phone: string;
  status: 'waiting' | 'with_doctor' | 'completed';
  priority: 'normal' | 'urgent';
  arrivalTime: string;
  estimatedWaitTime: string;
  assignedDoctor?: string;
}

export default function QueuePage() {
  const [patients, setPatients] = useState<QueuePatient[]>([
    {
      id: 1,
      queueNumber: 1,
      name: 'John Doe',
      phone: '+1-555-0123',
      status: 'with_doctor',
      priority: 'normal',
      arrivalTime: '9:15 AM',
      estimatedWaitTime: '0 min',
      assignedDoctor: 'Dr. Smith'
    },
    {
      id: 2,
      queueNumber: 2,
      name: 'Sarah Wilson',
      phone: '+1-555-0124',
      status: 'waiting',
      priority: 'urgent',
      arrivalTime: '9:30 AM',
      estimatedWaitTime: '5 min'
    },
    {
      id: 3,
      queueNumber: 3,
      name: 'Michael Brown',
      phone: '+1-555-0125',
      status: 'waiting',
      priority: 'normal',
      arrivalTime: '9:45 AM',
      estimatedWaitTime: '20 min'
    }
  ]);

  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    priority: 'normal' as 'normal' | 'urgent'
  });
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'with_doctor': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    return priority === 'urgent' 
      ? 'bg-red-100 text-red-800 border-red-200' 
      : 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const addPatient = () => {
    if (!newPatient.name.trim() || !newPatient.phone.trim()) return;

    const nextQueueNumber = Math.max(...patients.map(p => p.queueNumber), 0) + 1;
    const now = new Date();
    
    const patient: QueuePatient = {
      id: Date.now(),
      queueNumber: nextQueueNumber,
      name: newPatient.name.trim(),
      phone: newPatient.phone.trim(),
      status: 'waiting',
      priority: newPatient.priority,
      arrivalTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      estimatedWaitTime: patients.filter(p => p.status === 'waiting').length * 15 + ' min'
    };

    setPatients(prev => [...prev, patient]);
    setNewPatient({ name: '', phone: '', priority: 'normal' });
    setIsAddDialogOpen(false);
  };

  const updatePatientStatus = (patientId: number, newStatus: 'waiting' | 'with_doctor' | 'completed') => {
    setPatients(prev => prev.map(patient => 
      patient.id === patientId 
        ? { ...patient, status: newStatus }
        : patient
    ));
  };

  const waitingCount = patients.filter(p => p.status === 'waiting').length;
  const withDoctorCount = patients.filter(p => p.status === 'with_doctor').length;
  const completedCount = patients.filter(p => p.status === 'completed').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Queue Management</h1>
            <p className="text-gray-600">Manage walk-in patients and track queue progress</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Patient to Queue
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Patient to Queue</DialogTitle>
                <DialogDescription>
                  Add a walk-in patient to the queue and assign them a queue number.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Patient Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter patient name"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="Enter phone number"
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select 
                    value={newPatient.priority} 
                    onValueChange={(value: 'normal' | 'urgent') => 
                      setNewPatient(prev => ({ ...prev, priority: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addPatient} disabled={!newPatient.name.trim() || !newPatient.phone.trim()}>
                    Add to Queue
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Queue Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total in Queue</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{patients.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Waiting</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{waitingCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">With Doctor</CardTitle>
              <User className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{withDoctorCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Queue List */}
        <Card>
          <CardHeader>
            <CardTitle>Current Queue</CardTitle>
            <CardDescription>
              Manage patient status and track progress through the queue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {patients.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No patients in queue</h3>
                  <p className="text-gray-600 mb-4">Add the first patient to get started.</p>
                </div>
              ) : (
                patients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold text-blue-600">#{patient.queueNumber}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-medium text-gray-900">{patient.name}</h3>
                          <Badge className={getPriorityColor(patient.priority)}>
                            {patient.priority === 'urgent' && <AlertCircle className="w-3 h-3 mr-1" />}
                            {patient.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-1" />
                            {patient.phone}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            Arrived: {patient.arrivalTime}
                          </div>
                          {patient.assignedDoctor && (
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-1" />
                              {patient.assignedDoctor}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge className={getStatusColor(patient.status)}>
                        {patient.status.replace('_', ' ')}
                      </Badge>
                      <div className="text-sm text-gray-600">
                        Wait: {patient.estimatedWaitTime}
                      </div>
                      <Select 
                        value={patient.status} 
                        onValueChange={(value: 'waiting' | 'with_doctor' | 'completed') => 
                          updatePatientStatus(patient.id, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="waiting">Waiting</SelectItem>
                          <SelectItem value="with_doctor">With Doctor</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}