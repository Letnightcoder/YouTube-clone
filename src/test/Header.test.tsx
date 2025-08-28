import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Header from '../components/Header';
import userSlice from '../store/userSlice';
import videosSlice from '../store/videosSlice';

const mockStore = configureStore({
  reducer: {
    user: userSlice,
    videos: videosSlice,
  },
  preloadedState: {
    user: {
      currentUser: null,
      likedVideos: [],
      dislikedVideos: [],
      subscribedChannels: [],
      watchHistory: [],
    },
    videos: {
      allVideos: [],
      currentVideo: null,
      searchResults: [],
      trendingVideos: [],
      recommendedVideos: [],
      loading: false,
      searchQuery: '',
    },
  },
});

const renderHeader = () => {
  return render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );
};

describe('Header', () => {
  it('renders YouTube logo and brand', () => {
    renderHeader();
    
    expect(screen.getByText('YouTube')).toBeInTheDocument();
    expect(screen.getByText('YT')).toBeInTheDocument();
  });

  it('displays search input with placeholder', () => {
    renderHeader();
    
    const searchInput = screen.getByPlaceholderText('Search');
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute('type', 'text');
  });

  it('shows search suggestions when typing', () => {
    renderHeader();
    
    const searchInput = screen.getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'music' } });
    
    // Should show suggestions containing 'music'
    expect(screen.getByText('music videos')).toBeInTheDocument();
  });

  it('displays sign in button when not authenticated', () => {
    renderHeader();
    
    const signInButton = screen.getByText('Sign In');
    expect(signInButton).toBeInTheDocument();
  });

  it('handles search submission', () => {
    renderHeader();
    
    const searchInput = screen.getByPlaceholderText('Search');
    const searchButton = screen.getByLabelText('Search');
    
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    fireEvent.click(searchButton);
    
    // Should clear suggestions after search
    expect(screen.queryByText('music videos')).not.toBeInTheDocument();
  });

  it('allows searching with Enter key', () => {
    renderHeader();
    
    const searchInput = screen.getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'test query' } });
    fireEvent.keyPress(searchInput, { key: 'Enter', code: 'Enter', charCode: 13 });
    
    // Should update search input
    expect(searchInput).toHaveValue('test query');
  });
});