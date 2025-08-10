'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  Search, 
  Filter, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  gender: 'male' | 'female';
  location: string;
  isAvailable: boolean;
  workingHours: string;
  experience: string;
  consultationFee: number;
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: 1,
      name: 'Dr. Robert Smith',
      email: 'r.smith@clinic.com',
      phone: '+1-555-0201',
      specialization: 'Cardiology',
      gender: 'male',
      location: 'Building A, Room 101',
      isAvailable: true,
      workingHours: '9:00 AM - 5:00 PM',
      experience: '15 years',
      consultationFee: 150
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      email: 's.johnson@clinic.com',
      phone: '+1-555-0202',
      specialization: 'Dermatology',
      gender: 'female',
      location: 'Building B, Room 203',
      isAvailable: true,
      workingHours: '10:00 AM - 6:00 PM',
      experience: '12 years',
      consultationFee: 120
    },
    {
      id: 3,
      name: 'Dr. Michael Davis',
      email: 'm.davis@clinic.com',
      phone: '+1-555-0203',
      specialization: 'Pediatrics',
      gender: 'male',
      location: 'Building A, Room 205',
      isAvailable: false,
      workingHours: '8:30 AM - 4:30 PM',
      experience: '18 years',
      consultationFee: 130
    },
    {
      id: 4,
      name: 'Dr. Emily Wilson',
      email: 'e.wilson@clinic.com',
      phone: '+1-555-0204',
      specialization: 'Orthopedics',
      gender: 'female',
      location: 'Building C, Room 301',
      isAvailable: true,
      workingHours: '9:30 AM - 5:30 PM',
      experience: '10 years',
      consultationFee: 140
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const [doctorForm, setDoctorForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    gender: 'male' as 'male' | 'female',
    location: '',
    workingHours: '',
    experience: '',
    consultationFee: 0
  });

  const specializations = ['Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'Neurology', 'Oncology'];

  const resetForm = () => {
    setDoctorForm({
      name: '',
      email: '',
      phone: '',
      specialization: '',
      gender: 'male',
      location: '',
      workingHours: '',
      experience: '',
      consultationFee: 0
    });
  };

  const openEditDialog = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setDoctorForm({
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone,
      specialization: doctor.specialization,
      gender: doctor.gender,
      location: doctor.location,
      workingHours: doctor.workingHours,
      experience: doctor.experience,
      consultationFee: doctor.consultationFee
    });
    setIsAddDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!doctorForm.name.trim() || !doctorForm.email.trim() || !doctorForm.specialization) {
      return;
    }

    if (editingDoctor) {
      // Edit existing doctor
      setDoctors(prev => prev.map(doctor => 
        doctor.id === editingDoctor.id 
          ? { ...doctor, ...doctorForm }
          : doctor
      ));
    } else {
      // Add new doctor
      const newDoctor: Doctor = {
        id: Date.now(),
        ...doctorForm,
        isAvailable: true
      };
      setDoctors(prev => [...prev, newDoctor]);
    }

    setIsAddDialogOpen(false);
    setEditingDoctor(null);
    resetForm();
  };

  const toggleAvailability = (doctorId: number) => {
    setDoctors(prev => prev.map(doctor => 
      doctor.id === doctorId 
        ? { ...doctor, isAvailable: !doctor.isAvailable }
        : doctor
    ));
  };

  const deleteDoctor = (doctorId: number) => {
    if (confirm('Are you sure you want to delete this doctor?')) {
      setDoctors(prev => prev.filter(doctor => doctor.id !== doctorId));
    }
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = specializationFilter === 'all' || doctor.specialization === specializationFilter;
    const matchesAvailability = availabilityFilter === 'all' || 
                               (availabilityFilter === 'available' && doctor.isAvailable) ||
                               (availabilityFilter === 'unavailable' && !doctor.isAvailable);
    return matchesSearch && matchesSpecialization && matchesAvailability;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Doctor Management</h1>
            <p className="text-gray-600">Manage doctor profiles, availability, and information</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
            setIsAddDialogOpen(open);
            if (!open) {
              setEditingDoctor(null);
              resetForm();
            }
          }}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle>
                <DialogDescription>
                  {editingDoctor ? 'Update doctor information' : 'Add a new doctor to the clinic'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Dr. John Doe"
                      value={doctorForm.name}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="doctor@clinic.com"
                      value={doctorForm.email}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+1-555-0123"
                      value={doctorForm.phone}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>Specialization</Label>
                    <Select 
                      value={doctorForm.specialization} 
                      onValueChange={(value) => setDoctorForm(prev => ({ ...prev, specialization: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select specialization" />
                      </SelectTrigger>
                      <SelectContent>
                        {specializations.map((spec) => (
                          <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label>Gender</Label>
                    <Select 
                      value={doctorForm.gender} 
                      onValueChange={(value: 'male' | 'female') => setDoctorForm(prev => ({ ...prev, gender: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="Building A, Room 101"
                      value={doctorForm.location}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="workingHours">Working Hours</Label>
                    <Input
                      id="workingHours"
                      placeholder="9:00 AM - 5:00 PM"
                      value={doctorForm.workingHours}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, workingHours: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="experience">Experience</Label>
                    <Input
                      id="experience"
                      placeholder="10 years"
                      value={doctorForm.experience}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, experience: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="consultationFee">Consultation Fee ($)</Label>
                    <Input
                      id="consultationFee"
                      type="number"
                      placeholder="150"
                      value={doctorForm.consultationFee || ''}
                      onChange={(e) => setDoctorForm(prev => ({ ...prev, consultationFee: parseInt(e.target.value) || 0 }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmit} disabled={
                  !doctorForm.name.trim() || !doctorForm.email.trim() || !doctorForm.specialization
                }>
                  {editingDoctor ? 'Update Doctor' : 'Add Doctor'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardHeader>
            <CardTitle>Search & Filter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by doctor name or specialization..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Specializations</SelectItem>
                    {specializations.map((spec) => (
                      <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="unavailable">Unavailable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{doctor.name}</CardTitle>
                        <CardDescription>{doctor.specialization}</CardDescription>
                      </div>
                    </div>
                    <Badge className={doctor.isAvailable 
                      ? 'bg-green-100 text-green-800 border-green-200' 
                      : 'bg-red-100 text-red-800 border-red-200'
                    }>
                      {doctor.isAvailable ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Available
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3 mr-1" />
                          Unavailable
                        </>
                      )}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      {doctor.email}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      {doctor.phone}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {doctor.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {doctor.workingHours}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Experience: {doctor.experience}</span>
                      <span className="font-semibold">${doctor.consultationFee}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      <Switch 
                        checked={doctor.isAvailable}
                        onCheckedChange={() => toggleAvailability(doctor.id)}
                      />
                      <span className="text-sm text-gray-600">Available</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditDialog(doctor)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => deleteDoctor(doctor.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}