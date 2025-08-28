import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, Check } from 'lucide-react';
import VideoGrid from '../components/VideoGrid';
import { RootState } from '../store';
import { subscribeToChannel, unsubscribeFromChannel } from '../store/userSlice';
import { fetchVideos } from '../api/videos';
import { fetchChannels } from '../api/comments';
import { Video } from '../store/videosSlice';

const ChannelPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { currentUser, subscribedChannels } = useSelector((state: RootState) => state.user);
  
  const [channel, setChannel] = useState<any>(null);
  const [channelVideos, setChannelVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'videos' | 'playlists' | 'about'>('videos');

  useEffect(() => {
    if (id) {
      loadChannelData(id);
    }
  }, [id]);

  const loadChannelData = async (channelId: string) => {
    setLoading(true);
    try {
      const [channels, allVideos] = await Promise.all([
        fetchChannels(),
        fetchVideos(),
      ]);

      const channelData = channels.find((c: any) => c.id === channelId);
      setChannel(channelData);

      // Filter videos by channel
      const videos = allVideos.filter(video => video.channelId === channelId);
      setChannelVideos(videos);
    } catch (error) {
      console.error('Error loading channel:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = () => {
    if (!id || !currentUser) return;
    
    if (subscribedChannels.includes(id)) {
      dispatch(unsubscribeFromChannel(id));
    } else {
      dispatch(subscribeToChannel(id));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="animate-pulse">
          <div className="h-48 bg-gray-300" />
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gray-300 rounded-full" />
              <div className="space-y-2">
                <div className="h-6 bg-gray-300 rounded w-48" />
                <div className="h-4 bg-gray-300 rounded w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!channel) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-500 text-lg">Channel not found</p>
      </div>
    );
  }

  const isSubscribed = subscribedChannels.includes(id || '');

  return (
    <div className="min-h-screen bg-white">
      {/* Channel Banner */}
      <div className="relative h-48 bg-gradient-to-r from-blue-500 to-purple-600">
        {channel.banner && (
          <img
            src={channel.banner}
            alt={`${channel.name} banner`}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Channel Info */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 py-6">
          <img
            src={channel.avatar}
            alt={channel.name}
            className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
          />
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{channel.name}</h1>
              {channel.verified && (
                <Check className="w-6 h-6 text-gray-400 bg-gray-200 rounded-full p-1" />
              )}
            </div>
            <p className="text-gray-600 mb-2">{channel.subscribers} subscribers</p>
            <p className="text-gray-700">{channel.description}</p>
          </div>
          
          <button
            onClick={handleSubscribe}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-colors ${
              isSubscribed
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
            disabled={!currentUser}
          >
            <Bell size={20} />
            <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('videos')}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'videos'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Videos ({channelVideos.length})
            </button>
            <button
              onClick={() => setActiveTab('playlists')}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'playlists'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Playlists
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'about'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              About
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="py-6">
          {activeTab === 'videos' && (
            <>
              {channelVideos.length > 0 ? (
                <VideoGrid videos={channelVideos} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No videos found</p>
                </div>
              )}
            </>
          )}
          
          {activeTab === 'playlists' && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No playlists available</p>
            </div>
          )}
          
          {activeTab === 'about' && (
            <div className="max-w-4xl">
              <h2 className="text-xl font-semibold mb-4">About {channel.name}</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-700 mb-4">{channel.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>Subscribers:</strong> {channel.subscribers}
                  </div>
                  <div>
                    <strong>Verified:</strong> {channel.verified ? 'Yes' : 'No'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChannelPage;