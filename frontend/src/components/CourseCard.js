import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = ({ course }) => {
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300 }}
      data-testid="course-card"
    >
      <Link to={`/courses/${course.id}`}>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600 rounded-lg overflow-hidden transition-all shadow-lg shadow-black/20 h-full">
          {/* Thumbnail */}
          <div className="aspect-video w-full overflow-hidden bg-slate-700">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full">
                {course.category}
              </span>
              <div className="flex items-center text-slate-400 text-xs">
                <Calendar className="w-3 h-3 mr-1" />
                {formatDate(course.dateAdded)}
              </div>
            </div>

            <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 font-['Manrope']">
              {course.title}
            </h3>

            <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed mb-4">
              {course.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-blue-400 text-sm font-medium">Learn More</span>
              <ExternalLink className="w-4 h-4 text-blue-400" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CourseCard;