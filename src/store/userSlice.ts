import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
  avatar: string;
  isAuthenticated: boolean;
}

interface UserState {
  currentUser: User | null;
  likedVideos: string[];
  dislikedVideos: string[];
  subscribedChannels: string[];
  watchHistory: string[];
}

const initialState: UserState = {
  currentUser: null,
  likedVideos: [],
  dislikedVideos: [],
  subscribedChannels: [],
  watchHistory: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
    },
    likeVideo: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      if (!state.likedVideos.includes(videoId)) {
        state.likedVideos.push(videoId);
      }
      // Remove from disliked if present
      state.dislikedVideos = state.dislikedVideos.filter(id => id !== videoId);
    },
    unlikeVideo: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      state.likedVideos = state.likedVideos.filter(id => id !== videoId);
    },
    dislikeVideo: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      if (!state.dislikedVideos.includes(videoId)) {
        state.dislikedVideos.push(videoId);
      }
      // Remove from liked if present
      state.likedVideos = state.likedVideos.filter(id => id !== videoId);
    },
    undislikeVideo: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      state.dislikedVideos = state.dislikedVideos.filter(id => id !== videoId);
    },
    subscribeToChannel: (state, action: PayloadAction<string>) => {
      const channelId = action.payload;
      if (!state.subscribedChannels.includes(channelId)) {
        state.subscribedChannels.push(channelId);
      }
    },
    unsubscribeFromChannel: (state, action: PayloadAction<string>) => {
      const channelId = action.payload;
      state.subscribedChannels = state.subscribedChannels.filter(id => id !== channelId);
    },
    addToWatchHistory: (state, action: PayloadAction<string>) => {
      const videoId = action.payload;
      // Remove if already exists to move to front
      state.watchHistory = state.watchHistory.filter(id => id !== videoId);
      state.watchHistory.unshift(videoId);
      // Keep only last 100 videos
      state.watchHistory = state.watchHistory.slice(0, 100);
    },
  },
});

export const {
  login,
  logout,
  likeVideo,
  unlikeVideo,
  dislikeVideo,
  undislikeVideo,
  subscribeToChannel,
  unsubscribeFromChannel,
  addToWatchHistory,
} = userSlice.actions;

export default userSlice.reducer;