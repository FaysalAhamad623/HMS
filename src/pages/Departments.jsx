import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Brain, 
  Baby, 
  Eye, 
  Bone, 
  Stethoscope, 
  Activity, 
  Zap,
  Users,
  Clock,
  Award
} from 'lucide-react';

const Departments = () => {
  const departments = [
    {
      icon: Heart,
      name: 'Cardiology',
      description: 'Comprehensive heart care with advanced diagnostic and treatment options.',
      services: ['ECG', 'Echocardiography', 'Cardiac Surgery', 'Angioplasty'],
      doctors: 8,
      color: 'bg-red-500',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Brain,
      name: 'Neurology',
      description: 'Expert care for neurological disorders and brain health.',
      services: ['Brain Surgery', 'Stroke Treatment', 'Epilepsy Care', 'Memory Clinic'],
      doctors: 6,
      color: 'bg-purple-500',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Baby,
      name: 'Pediatrics',
      description: 'Specialized healthcare for infants, children, and adolescents.',
      services: ['Newborn Care', 'Vaccinations', 'Growth Monitoring', 'Pediatric Surgery'],
      doctors: 10,
      color: 'bg-pink-500',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Bone,
      name: 'Orthopedics',
      description: 'Treatment of musculoskeletal system disorders and injuries.',
      services: ['Joint Replacement', 'Sports Medicine', 'Trauma Care', 'Arthroscopy'],
      doctors: 12,
      color: 'bg-blue-500',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Eye,
      name: 'Ophthalmology',
      description: 'Complete eye care services from routine exams to complex surgeries.',
      services: ['Cataract Surgery', 'Retinal Care', 'LASIK', 'Glaucoma Treatment'],
      doctors: 5,
      color: 'bg-green-500',
      image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Stethoscope,
      name: 'Internal Medicine',
      description: 'Comprehensive care for adult diseases and preventive medicine.',
      services: ['Health Checkups', 'Chronic Disease Management', 'Preventive Care', 'Diagnostics'],
      doctors: 15,
      color: 'bg-teal-500',
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Activity,
      name: 'Emergency Medicine',
      description: '24/7 emergency care with rapid response and critical care.',
      services: ['Trauma Care', 'Critical Care', 'Emergency Surgery', 'Ambulance Service'],
      doctors: 20,
      color: 'bg-orange-500',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Zap,
      name: 'Radiology',
      description: 'Advanced imaging services for accurate diagnosis.',
      services: ['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'],
      doctors: 7,
      color: 'bg-yellow-500',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Departments</h1>
            <p className="text-xl text-gray-200 mb-8">
              Comprehensive healthcare services across multiple specialties with expert doctors 
              and state-of-the-art medical technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={dept.image}
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute top-4 left-4">
                    <div className={`${dept.color} p-3 rounded-lg`}>
                      <dept.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold text-gray-600">{dept.doctors} Doctors</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{dept.name}</h3>
                  <p className="text-gray-600 mb-4">{dept.description}</p>
                  <div className="space-y-2 mb-4">
                    <h4 className="font-semibold text-gray-900">Services:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {dept.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="text-sm text-gray-600 flex items-center">
                          <div className="w-1 h-1 bg-teal-600 rounded-full mr-2"></div>
                          {service}
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition-colors duration-200">
                    Book Consultation
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Departments?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our departments are equipped with cutting-edge technology and staffed by 
              experienced healthcare professionals committed to excellence.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
            >
              <div className="bg-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Specialists</h3>
              <p className="text-gray-600">
                Board-certified specialists with years of experience in their respective fields.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
            >
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Technology</h3>
              <p className="text-gray-600">
                State-of-the-art medical equipment and innovative treatment methods.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
            >
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">24/7 Availability</h3>
              <p className="text-gray-600">
                Round-the-clock emergency services and critical care support.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Medical Consultation?
            </h2>
            <p className="text-xl mb-8 text-teal-100">
              Our expert specialists are available to provide you with the best possible care. 
              Schedule your appointment today.
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Book Appointment Now
            </button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Departments;