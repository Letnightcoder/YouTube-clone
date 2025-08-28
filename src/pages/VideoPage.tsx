import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ThumbsUp, ThumbsDown, Share, Download, Bell } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import VideoPlayer from '../components/VideoPlayer';
import Comments from '../components/Comments';
import VideoCard from '../components/VideoCard';
import { RootState } from '../store';
import { setCurrentVideo } from '../store/videosSlice';
import { 
  addToWatchHistory, 
  likeVideo, 
  unlikeVideo, 
  dislikeVideo, 
  undislikeVideo,
  subscribeToChannel,
  unsubscribeFromChannel
} from '../store/userSlice';
import { fetchVideoById, fetchRelatedVideos } from '../api/videos';
import { fetchChannels } from '../api/comments';
import { Video } from '../store/videosSlice';

const VideoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { currentVideo } = useSelector((state: RootState) => state.videos);
  const { currentUser, likedVideos, dislikedVideos, subscribedChannels } = useSelector(
    (state: RootState) => state.user
  );
  
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  const [channel, setChannel] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadVideo(id);
    }
  }, [id]);

  const loadVideo = async (videoId: string) => {
    setLoading(true);
    try {
      const [video, related, channels] = await Promise.all([
        fetchVideoById(videoId),
        fetchRelatedVideos(videoId),
        fetchChannels(),
      ]);

      if (video) {
        dispatch(setCurrentVideo(video));
        dispatch(addToWatchHistory(videoId));
        
        const channelData = channels.find((c: any) => c.id === video.channelId);
        setChannel(channelData);
      }
      
      setRelatedVideos(related);
    } catch (error) {
      console.error('Error loading video:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = () => {
    if (!currentVideo || !currentUser) return;
    
    if (likedVideos.includes(currentVideo.id)) {
      dispatch(unlikeVideo(currentVideo.id));
    } else {
      dispatch(likeVideo(currentVideo.id));
    }
  };

  const handleDislike = () => {
    if (!currentVideo || !currentUser) return;
    
    if (dislikedVideos.includes(currentVideo.id)) {
      dispatch(undislikeVideo(currentVideo.id));
    } else {
      dispatch(dislikeVideo(currentVideo.id));
    }
  };

  const handleSubscribe = () => {
    if (!currentVideo || !currentUser) return;
    
    if (subscribedChannels.includes(currentVideo.channelId)) {
      dispatch(unsubscribeFromChannel(currentVideo.channelId));
    } else {
      dispatch(subscribeToChannel(currentVideo.channelId));
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
    } catch {
      return 'Recently';
    }
  };

  if (loading || !currentVideo) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="aspect-video bg-gray-300 rounded-lg animate-pulse" />
              <div className="space-y-3">
                <div className="h-6 bg-gray-300 rounded animate-pulse" />
                <div className="h-4 bg-gray-300 rounded w-1/3 animate-pulse" />
              </div>
            </div>
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex space-x-3 animate-pulse">
                  <div className="w-24 h-16 bg-gray-300 rounded" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-300 rounded" />
                    <div className="h-3 bg-gray-300 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isLiked = likedVideos.includes(currentVideo.id);
  const isDisliked = dislikedVideos.includes(currentVideo.id);
  const isSubscribed = subscribedChannels.includes(currentVideo.channelId);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <VideoPlayer videoUrl={currentVideo.videoUrl} title={currentVideo.title} />
            
            {/* Video Info */}
            <div className="space-y-4">
              <h1 className="text-xl font-semibold text-gray-900">
                {currentVideo.title}
              </h1>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    {currentVideo.views} views • {formatDate(currentVideo.publishedAt)}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleLike}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
                      isLiked
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    disabled={!currentUser}
                  >
                    <ThumbsUp size={20} />
                    <span>{currentVideo.likes.toLocaleString()}</span>
                  </button>
                  
                  <button
                    onClick={handleDislike}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
                      isDisliked
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    disabled={!currentUser}
                  >
                    <ThumbsDown size={20} />
                  </button>
                  
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
                    <Share size={20} />
                    <span>Share</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors">
                    <Download size={20} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
              
              {/* Channel Info */}
              <div className="flex items-center justify-between py-4 border-t border-b border-gray-200">
                <div className="flex items-center space-x-4">
                  <Link to={`/channel/${currentVideo.channelId}`}>
                    {channel ? (
                      <img
                        src={channel.avatar}
                        alt={currentVideo.channel}
                        className="w-12 h-12 rounded-full"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-gray-600 font-medium">
                          {currentVideo.channel[0]}
                        </span>
                      </div>
                    )}
                  </Link>
                  <div>
                    <Link 
                      to={`/channel/${currentVideo.channelId}`}
                      className="font-medium text-gray-900 hover:text-blue-600 transition-colors"
                    >
                      {currentVideo.channel}
                    </Link>
                    <p className="text-sm text-gray-600">
                      {channel?.subscribers} subscribers
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={handleSubscribe}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-full font-medium transition-colors ${
                    isSubscribed
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                  disabled={!currentUser}
                >
                  <Bell size={18} />
                  <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
                </button>
              </div>
              
              {/* Description */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {currentVideo.description}
                </p>
              </div>
            </div>
            
            {/* Comments */}
            <Comments videoId={currentVideo.id} />
          </div>
          
          {/* Sidebar - Related Videos */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Up next</h3>
            <div className="space-y-3">
              {relatedVideos.map((video) => (
                <div key={video.id} className="flex space-x-3">
                  <Link to={`/video/${video.id}`} className="flex-shrink-0">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-40 h-24 object-cover rounded-lg hover:scale-105 transition-transform"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link 
                      to={`/video/${video.id}`}
                      className="block font-medium text-sm text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-1"
                    >
                      {video.title}
                    </Link>
                    <Link
                      to={`/channel/${video.channelId}`}
                      className="text-xs text-gray-600 hover:text-gray-800 transition-colors block mb-1"
                    >
                      {video.channel}
                    </Link>
                    <p className="text-xs text-gray-500">
                      {video.views} views • {formatDate(video.publishedAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;