import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import { Video } from '../store/videosSlice';

const mockVideo: Video = {
  id: 'test-video',
  title: 'Test Video Title',
  channel: 'Test Channel',
  channelId: 'test-channel-id',
  thumbnail: 'https://example.com/thumbnail.jpg',
  duration: '3:45',
  views: '1M',
  publishedAt: '2023-01-15T10:00:00Z',
  description: 'Test description',
  likes: 1000,
  dislikes: 10,
  videoUrl: 'https://example.com/video.mp4',
};

const renderVideoCard = (video = mockVideo) => {
  return render(
    <BrowserRouter>
      <VideoCard video={video} />
    </BrowserRouter>
  );
};

describe('VideoCard', () => {
  it('renders video information correctly', () => {
    renderVideoCard();
    
    expect(screen.getByText('Test Video Title')).toBeInTheDocument();
    expect(screen.getByText('Test Channel')).toBeInTheDocument();
    expect(screen.getByText('1M views')).toBeInTheDocument();
    expect(screen.getByText('3:45')).toBeInTheDocument();
  });

  it('displays video thumbnail with correct alt text', () => {
    renderVideoCard();
    
    const thumbnail = screen.getByAltText('Test Video Title');
    expect(thumbnail).toBeInTheDocument();
    expect(thumbnail).toHaveAttribute('src', mockVideo.thumbnail);
  });

  it('creates proper link to video page', () => {
    renderVideoCard();
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', `/video/${mockVideo.id}`);
  });

  it('displays duration in bottom right corner', () => {
    renderVideoCard();
    
    const duration = screen.getByText('3:45');
    expect(duration).toBeInTheDocument();
    expect(duration.parentElement).toHaveClass('absolute', 'bottom-2', 'right-2');
  });

  it('handles missing thumbnail gracefully', () => {
    const videoWithoutThumbnail = { ...mockVideo, thumbnail: '' };
    renderVideoCard(videoWithoutThumbnail);
    
    // Should still render the video card without crashing
    expect(screen.getByText('Test Video Title')).toBeInTheDocument();
  });
});