import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { BookOpen, Briefcase, FolderOpen, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    courses: 0,
    jobs: 0,
    categories: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [coursesRes, jobsRes, categoriesRes] = await Promise.all([
        axios.get(`${API}/courses`),
        axios.get(`${API}/jobs`),
        axios.get(`${API}/categories`)
      ]);

      setStats({
        courses: coursesRes.data.length,
        jobs: jobsRes.data.length,
        categories: categoriesRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Courses',
      value: stats.courses,
      icon: BookOpen,
      color: 'bg-blue-500/20 text-blue-400',
      link: '/admin/courses'
    },
    {
      title: 'Total Jobs',
      value: stats.jobs,
      icon: Briefcase,
      color: 'bg-green-500/20 text-green-400',
      link: '/admin/jobs'
    },
    {
      title: 'Categories',
      value: stats.categories,
      icon: FolderOpen,
      color: 'bg-purple-500/20 text-purple-400',
      link: '/admin/categories'
    },
    {
      title: 'Growth',
      value: '+12%',
      icon: TrendingUp,
      color: 'bg-orange-500/20 text-orange-400',
      isPercentage: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950" data-testid="admin-dashboard-page">
      <Navbar isAdmin={true} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 font-['Manrope']">
            Dashboard
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Manage your courses, jobs, and categories from one place.
          </p>
        </motion.div>

        {/* Stats Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-slate-800/50 rounded-lg h-40 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              const CardWrapper = stat.link ? 'a' : 'div';

              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <CardWrapper
                    href={stat.link}
                    className={`block bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-6 ${
                      stat.link ? 'hover:border-slate-600 transition-all cursor-pointer' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-slate-400 text-sm font-medium mb-2">{stat.title}</h3>
                    <p className="text-white text-3xl font-bold font-['Manrope']">{stat.value}</p>
                  </CardWrapper>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 font-['Manrope']">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="/admin/courses"
              data-testid="quick-action-courses"
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 rounded-lg p-6 transition-all group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500/20 group-hover:bg-blue-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Manage Courses</h3>
                  <p className="text-slate-400 text-sm">Add, edit, or delete courses</p>
                </div>
              </div>
            </a>

            <a
              href="/admin/jobs"
              data-testid="quick-action-jobs"
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-green-500/50 rounded-lg p-6 transition-all group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500/20 group-hover:bg-green-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <Briefcase className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Manage Jobs</h3>
                  <p className="text-slate-400 text-sm">Post and manage job listings</p>
                </div>
              </div>
            </a>

            <a
              href="/admin/categories"
              data-testid="quick-action-categories"
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 rounded-lg p-6 transition-all group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 group-hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                  <FolderOpen className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Manage Categories</h3>
                  <p className="text-slate-400 text-sm">Organize course & job categories</p>
                </div>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;