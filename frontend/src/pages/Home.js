import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CourseCard from '../components/CourseCard';
import JobCard from '../components/JobCard';
import AdSense from '../components/AdSense';
import { ArrowRight, BookOpen, Briefcase, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, jobsRes] = await Promise.all([
        axios.get(`${API}/courses`),
        axios.get(`${API}/jobs`)
      ]);
      setCourses(coursesRes.data.slice(0, 3));
      setJobs(jobsRes.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden" data-testid="hero-section">
        {/* Hero Glow */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-500/15 via-transparent to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-none tracking-tight font-['Manrope']">
              Learn. Grow.
              <span className="text-blue-500"> Succeed.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto">
              Discover quality courses and career opportunities curated for your success. Your journey to excellence starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/courses"
                data-testid="hero-explore-courses-btn"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all active:scale-95 shadow-[0_0_25px_rgba(59,130,246,0.5)] flex items-center space-x-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>Explore Courses</span>
              </Link>
              <Link
                to="/jobs"
                data-testid="hero-find-jobs-btn"
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-full font-semibold transition-all active:scale-95 flex items-center space-x-2"
              >
                <Briefcase className="w-5 h-5" />
                <span>Find Jobs</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-lg mb-4">
                <BookOpen className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{courses.length}+</h3>
              <p className="text-slate-400">Quality Courses</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-lg mb-4">
                <Briefcase className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{jobs.length}+</h3>
              <p className="text-slate-400">Job Opportunities</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500/20 rounded-lg mb-4">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">100%</h3>
              <p className="text-slate-400">Success Focused</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16" data-testid="featured-courses-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 font-['Manrope']">
                Featured Courses
              </h2>
              <p className="text-slate-400">Start learning with our top-rated courses</p>
            </div>
            <Link
              to="/courses"
              data-testid="view-all-courses-link"
              className="hidden sm:flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-800/50 rounded-lg h-80 animate-pulse"></div>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400">No courses available yet.</p>
            </div>
          )}

          <Link
            to="/courses"
            className="sm:hidden flex items-center justify-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors font-medium mt-6"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* AdSense */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AdSense slot="home-banner" />
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16" data-testid="featured-jobs-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 font-['Manrope']">
                Latest Jobs
              </h2>
              <p className="text-slate-400">Explore exciting career opportunities</p>
            </div>
            <Link
              to="/jobs"
              data-testid="view-all-jobs-link"
              className="hidden sm:flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-800/50 rounded-lg h-72 animate-pulse"></div>
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400">No jobs available yet.</p>
            </div>
          )}

          <Link
            to="/jobs"
            className="sm:hidden flex items-center justify-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors font-medium mt-6"
          >
            <span>View All Jobs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;