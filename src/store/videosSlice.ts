import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Video {
  id: string;
  title: string;
  channel: string;
  channelId: string;
  thumbnail: string;
  duration: string;
  views: string;
  publishedAt: string;
  description: string;
  likes: number;
  dislikes: number;
  videoUrl: string;
}

interface VideosState {
  allVideos: Video[];
  currentVideo: Video | null;
  searchResults: Video[];
  trendingVideos: Video[];
  recommendedVideos: Video[];
  loading: boolean;
  searchQuery: string;
}

const initialState: VideosState = {
  allVideos: [],
  currentVideo: null,
  searchResults: [],
  trendingVideos: [],
  recommendedVideos: [],
  loading: false,
  searchQuery: '',
};

const videosSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    setVideos: (state, action: PayloadAction<Video[]>) => {
      state.allVideos = action.payload;
    },
    setCurrentVideo: (state, action: PayloadAction<Video>) => {
      state.currentVideo = action.payload;
    },
    setSearchResults: (state, action: PayloadAction<Video[]>) => {
      state.searchResults = action.payload;
    },
    setTrendingVideos: (state, action: PayloadAction<Video[]>) => {
      state.trendingVideos = action.payload;
    },
    setRecommendedVideos: (state, action: PayloadAction<Video[]>) => {
      state.recommendedVideos = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  setVideos,
  setCurrentVideo,
  setSearchResults,
  setTrendingVideos,
  setRecommendedVideos,
  setLoading,
  setSearchQuery,
} = videosSlice.actions;

export default videosSlice.reducer;