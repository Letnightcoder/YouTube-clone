import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import VideoGrid from '../components/VideoGrid';
import { RootState } from '../store';
import { setSearchResults, setLoading } from '../store/videosSlice';
import { fetchVideos } from '../api/videos';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const dispatch = useDispatch();
  const { searchResults, loading } = useSelector((state: RootState) => state.videos);

  useEffect(() => {
    if (query) {
      searchVideos(query);
    }
  }, [query]);

  const searchVideos = async (searchQuery: string) => {
    dispatch(setLoading(true));
    try {
      const results = await fetchVideos(searchQuery);
      dispatch(setSearchResults(results));
    } catch (error) {
      console.error('Error searching videos:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Search results for "{query}"
          </h1>
          <p className="text-gray-600 mt-1">
            {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
          </p>
        </div>
        
        <VideoGrid videos={searchResults} loading={loading} />
      </main>
    </div>
  );
};

export default SearchPage;