import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import VideoGrid from '../components/VideoGrid';
import { RootState } from '../store';
import { setVideos, setTrendingVideos, setRecommendedVideos, setLoading } from '../store/videosSlice';
import { fetchVideos, fetchTrendingVideos } from '../api/videos';

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const { allVideos, trendingVideos, recommendedVideos, loading } = useSelector(
    (state: RootState) => state.videos
  );
  const [activeTab, setActiveTab] = useState<'recommended' | 'trending'>('recommended');

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    dispatch(setLoading(true));
    try {
      const [allVideosData, trendingVideosData] = await Promise.all([
        fetchVideos(),
        fetchTrendingVideos(),
      ]);

      dispatch(setVideos(allVideosData));
      dispatch(setRecommendedVideos(allVideosData));
      dispatch(setTrendingVideos(trendingVideosData));
    } catch (error) {
      console.error('Error loading videos:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const currentVideos = activeTab === 'trending' ? trendingVideos : recommendedVideos;

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex space-x-8 border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('recommended')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'recommended'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Recommended
          </button>
          <button
            onClick={() => setActiveTab('trending')}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'trending'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Trending
          </button>
        </div>

        {/* Videos Grid */}
        <VideoGrid videos={currentVideos} loading={loading} />
      </main>
    </div>
  );
};

export default Home;