import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Video } from '../store/videosSlice';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatPublishedDate = (dateString: string) => {
    try {
      const date = parseISO(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="group cursor-pointer" role="article">
      <Link to={`/video/${video.id}`} className="block">
        <div className="relative aspect-video mb-3 overflow-hidden rounded-lg bg-gray-200">
          {!imageError ? (
            <img
              src={video.thumbnail}
              alt={video.title}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-300">
              <span className="text-gray-500">No image</span>
            </div>
          )}
          
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gray-300 animate-pulse" />
          )}
          
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
            {video.duration}
          </div>
        </div>
        
        <div className="space-y-1">
          <h3 
            className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors"
            title={video.title}
          >
            {video.title}
          </h3>
          <p className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            {video.channel}
          </p>
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{formatPublishedDate(video.publishedAt)}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default VideoCard;