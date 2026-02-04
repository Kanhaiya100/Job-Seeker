import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AdSense from '../components/AdSense';
import { Calendar, ExternalLink, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API}/courses/${id}`);
      setCourse(response.data);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Course not found</h2>
            <Link to="/courses" className="text-blue-400 hover:text-blue-300">
              Back to courses
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col" data-testid="course-detail-page">
      <Navbar />

      <div className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            to="/courses"
            data-testid="back-to-courses-btn"
            className="inline-flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Courses</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Course Image */}
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-slate-800 mb-8">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Course Info */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-8">
              {/* Header */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="inline-block px-4 py-1.5 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
                  {course.category}
                </span>
                <div className="flex items-center text-slate-400 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Added on {formatDate(course.dateAdded)}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6 font-['Manrope']">
                {course.title}
              </h1>

              {/* Description */}
              <div className="prose prose-invert max-w-none mb-8">
                <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap">
                  {course.description}
                </p>
              </div>

              {/* CTA */}
              <a
                href={course.telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="join-telegram-btn"
                className="inline-flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all active:scale-95 shadow-[0_0_25px_rgba(59,130,246,0.5)]"
              >
                <span>Join Telegram Channel</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>

            {/* AdSense */}
            <div className="mt-8">
              <AdSense slot="course-detail" />
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CourseDetail;