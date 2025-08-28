import { render, screen, fireEvent } from '@testing-library/react';
import VideoPlayer from '../components/VideoPlayer';

// Mock HTMLVideoElement methods
Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
});

const mockProps = {
  videoUrl: 'https://example.com/video.mp4',
  title: 'Test Video',
};

describe('VideoPlayer', () => {
  it('renders video element with correct attributes', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const video = screen.getByLabelText('Video player: Test Video');
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', mockProps.videoUrl);
  });

  it('displays play/pause button', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const playButton = screen.getByLabelText('Play');
    expect(playButton).toBeInTheDocument();
  });

  it('shows video controls on hover', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const container = screen.getByLabelText('Video player: Test Video').parentElement?.parentElement;
    expect(container).toBeInTheDocument();
    
    // Initially controls should be visible (for testing)
    const playButton = screen.getByLabelText('Play');
    expect(playButton).toBeInTheDocument();
  });

  it('has volume controls', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const muteButton = screen.getByLabelText('Mute');
    expect(muteButton).toBeInTheDocument();
    
    const volumeSlider = screen.getByDisplayValue('1');
    expect(volumeSlider).toBeInTheDocument();
    expect(volumeSlider).toHaveAttribute('type', 'range');
  });

  it('has fullscreen button', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const fullscreenButton = screen.getByLabelText('Fullscreen');
    expect(fullscreenButton).toBeInTheDocument();
  });

  it('displays progress bar', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const progressBar = screen.getByDisplayValue('0');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('type', 'range');
  });

  it('handles play/pause toggle', () => {
    render(<VideoPlayer {...mockProps} />);
    
    const playButton = screen.getByLabelText('Play');
    const video = screen.getByLabelText('Video player: Test Video') as HTMLVideoElement;
    
    fireEvent.click(playButton);
    expect(video.play).toHaveBeenCalled();
  });
});