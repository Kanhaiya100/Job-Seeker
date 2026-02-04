import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Briefcase, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const JobCard = ({ job }) => {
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

  const getTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-green-500/20 text-green-400',
      'Intern': 'bg-purple-500/20 text-purple-400',
      'Remote': 'bg-blue-500/20 text-blue-400'
    };
    return colors[type] || 'bg-slate-500/20 text-slate-400';
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300 }}
      data-testid="job-card"
    >
      <Link to={`/jobs/${job.id}`}>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600 rounded-lg p-6 transition-all shadow-lg shadow-black/20 h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-1 font-['Manrope']">
                {job.title}
              </h3>
              <p className="text-slate-300 font-medium">{job.company}</p>
            </div>
            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(job.type)}`}>
              {job.type}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-slate-400 text-sm">
              <MapPin className="w-4 h-4 mr-2" />
              {job.location}
            </div>
            <div className="flex items-center text-slate-400 text-sm">
              <DollarSign className="w-4 h-4 mr-2" />
              {job.salary}
            </div>
            <div className="flex items-center text-slate-400 text-sm">
              <Calendar className="w-4 h-4 mr-2" />
              Posted {formatDate(job.datePosted)}
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed mb-4">
            {job.description}
          </p>

          {/* CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-700">
            <span className="text-blue-400 text-sm font-medium">View Details</span>
            <Briefcase className="w-4 h-4 text-blue-400" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default JobCard;