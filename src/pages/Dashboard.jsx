import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  FileText, 
  Settings, 
  Bell,
  Activity,
  Users,
  Heart,
  Clock,
  ChevronRight,
  Pill,
  Clipboard
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock user data - in real app this would come from authentication
  const user = {
    name: 'John Doe',
    type: 'patient',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
  };

  const appointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      date: '2024-02-15',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'Consultation'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Neurology',
      date: '2024-02-20',
      time: '2:30 PM',
      status: 'pending',
      type: 'Follow-up'
    }
  ];

  const medicalRecords = [
    {
      id: 1,
      date: '2024-01-15',
      doctor: 'Dr. Sarah Johnson',
      diagnosis: 'Hypertension',
      treatment: 'Medication prescribed',
      status: 'Ongoing'
    },
    {
      id: 2,
      date: '2024-01-10',
      doctor: 'Dr. Emily Davis',
      diagnosis: 'Annual Checkup',
      treatment: 'Routine examination',
      status: 'Completed'
    }
  ];

  const prescriptions = [
    {
      id: 1,
      medication: 'Lisinopril 10mg',
      dosage: 'Once daily',
      prescribedBy: 'Dr. Sarah Johnson',
      startDate: '2024-01-15',
      endDate: '2024-04-15',
      status: 'Active'
    },
    {
      id: 2,
      medication: 'Vitamin D3 1000IU',
      dosage: 'Once daily',
      prescribedBy: 'Dr. Emily Davis',
      startDate: '2024-01-10',
      endDate: '2024-07-10',
      status: 'Active'
    }
  ];

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'records', label: 'Medical Records', icon: FileText },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Ongoing': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 min-h-screen bg-gray-50"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {/* User Profile */}
              <div className="text-center mb-8">
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                <p className="text-gray-600 capitalize">{user.type}</p>
                <div className="mt-3">
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded-full">
                    Active Patient
                  </span>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                      activeTab === item.id
                        ? 'bg-teal-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 p-4 rounded-xl">
                      <div className="flex items-center">
                        <Calendar className="h-8 w-8 text-blue-600 mr-3" />
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{appointments.length}</p>
                          <p className="text-sm text-gray-600">Upcoming Appointments</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl">
                      <div className="flex items-center">
                        <FileText className="h-8 w-8 text-green-600 mr-3" />
                        <div>
                          <p className="text-2xl font-bold text-green-600">{medicalRecords.length}</p>
                          <p className="text-sm text-gray-600">Medical Records</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl">
                      <div className="flex items-center">
                        <Pill className="h-8 w-8 text-purple-600 mr-3" />
                        <div>
                          <p className="text-2xl font-bold text-purple-600">{prescriptions.length}</p>
                          <p className="text-sm text-gray-600">Active Prescriptions</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Appointment scheduled</p>
                          <p className="text-xs text-gray-600">with Dr. Sarah Johnson - Feb 15, 2024</p>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <Pill className="h-5 w-5 text-green-600 mr-3" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">Prescription updated</p>
                          <p className="text-xs text-gray-600">Lisinopril 10mg - Jan 15, 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">My Appointments</h2>
                  <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    Book New Appointment
                  </button>
                </div>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{appointment.doctor}</h3>
                          <p className="text-gray-600">{appointment.specialty}</p>
                          <div className="flex items-center mt-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{appointment.date} at {appointment.time}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{appointment.type}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                          <button className="text-teal-600 hover:text-teal-700 text-sm">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Medical Records Tab */}
            {activeTab === 'records' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Medical Records</h2>
                <div className="space-y-4">
                  {medicalRecords.map((record) => (
                    <div key={record.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <Clipboard className="h-5 w-5 text-blue-600 mr-2" />
                            <h3 className="font-semibold text-gray-900">{record.diagnosis}</h3>
                          </div>
                          <p className="text-gray-600 mb-1">Doctor: {record.doctor}</p>
                          <p className="text-gray-600 mb-1">Treatment: {record.treatment}</p>
                          <p className="text-sm text-gray-500">Date: {record.date}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                            {record.status}
                          </span>
                          <button className="text-teal-600 hover:text-teal-700 text-sm flex items-center">
                            View Full Record <ChevronRight className="h-4 w-4 ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Prescriptions Tab */}
            {activeTab === 'prescriptions' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Prescriptions</h2>
                <div className="space-y-4">
                  {prescriptions.map((prescription) => (
                    <div key={prescription.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <Pill className="h-5 w-5 text-green-600 mr-2" />
                            <h3 className="font-semibold text-gray-900">{prescription.medication}</h3>
                          </div>
                          <p className="text-gray-600 mb-1">Dosage: {prescription.dosage}</p>
                          <p className="text-gray-600 mb-1">Prescribed by: {prescription.prescribedBy}</p>
                          <p className="text-sm text-gray-500">
                            Duration: {prescription.startDate} to {prescription.endDate}
                          </p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(prescription.status)}`}>
                            {prescription.status}
                          </span>
                          <button className="text-teal-600 hover:text-teal-700 text-sm">
                            Refill Request
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div className="border-b border-gray-200 pb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          defaultValue={user.name}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="john.doe@example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-b border-gray-200 pb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Appointment reminders</span>
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Prescription refill alerts</span>
                        <input type="checkbox" defaultChecked className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Health tips and news</span>
                        <input type="checkbox" className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;