import axios from 'axios';
import { Video } from '../store/videosSlice';

const useYouTubeKey = !!import.meta.env.VITE_YT_KEY;

export interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    channelTitle: string;
    channelId: string;
    description: string;
    publishedAt: string;
    thumbnails: {
      medium: {
        url: string;
      };
    };
  };
  statistics?: {
    viewCount: string;
    likeCount: string;
  };
}

export async function fetchVideos(query = ''): Promise<Video[]> {
  if (useYouTubeKey) {
    try {
      const key = import.meta.env.VITE_YT_KEY;
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query)}&key=${key}&maxResults=12`;
      
      const searchResponse = await axios.get(searchUrl);
      const videoIds = searchResponse.data.items.map((item: YouTubeVideo) => item.id.videoId).join(',');
      
      // Get video statistics
      const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoIds}&key=${key}`;
      const statsResponse = await axios.get(statsUrl);
      
      return searchResponse.data.items.map((item: YouTubeVideo, index: number) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        thumbnail: item.snippet.thumbnails.medium.url,
        duration: '0:00', // YouTube API doesn't provide duration in search
        views: formatViews(statsResponse.data.items[index]?.statistics?.viewCount || '0'),
        publishedAt: item.snippet.publishedAt,
        description: item.snippet.description,
        likes: parseInt(statsResponse.data.items[index]?.statistics?.likeCount || '0'),
        dislikes: 0, // YouTube API no longer provides dislike count
        videoUrl: `https://www.youtube.com/embed/${item.id.videoId}`,
      }));
    } catch (error) {
      console.error('YouTube API error:', error);
      // Fallback to mock data on error
      return fetchMockVideos(query);
    }
  } else {
    return fetchMockVideos(query);
  }
}

async function fetchMockVideos(query = ''): Promise<Video[]> {
  try {
    const response = await fetch('/src/data/videos.json');
    const videos = await response.json();
    
    if (query) {
      return videos.filter((video: Video) =>
        video.title.toLowerCase().includes(query.toLowerCase()) ||
        video.channel.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    return videos;
  } catch (error) {
    console.error('Error fetching mock videos:', error);
    return [];
  }
}

export async function fetchVideoById(id: string): Promise<Video | null> {
  const videos = await fetchVideos();
  return videos.find(video => video.id === id) || null;
}

export async function fetchTrendingVideos(): Promise<Video[]> {
  if (useYouTubeKey) {
    try {
      const key = import.meta.env.VITE_YT_KEY;
      const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=US&maxResults=12&key=${key}`;
      
      const response = await axios.get(url);
      return response.data.items.map((item: any) => ({
        id: item.id,
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        channelId: item.snippet.channelId,
        thumbnail: item.snippet.thumbnails.medium.url,
        duration: '0:00',
        views: formatViews(item.statistics?.viewCount || '0'),
        publishedAt: item.snippet.publishedAt,
        description: item.snippet.description,
        likes: parseInt(item.statistics?.likeCount || '0'),
        dislikes: 0,
        videoUrl: `https://www.youtube.com/embed/${item.id}`,
      }));
    } catch (error) {
      console.error('YouTube API error:', error);
      return fetchMockVideos();
    }
  }
  
  return fetchMockVideos();
}

export async function fetchRelatedVideos(videoId: string): Promise<Video[]> {
  const allVideos = await fetchVideos();
  // Return random 5 videos excluding the current one
  return allVideos.filter(video => video.id !== videoId).slice(0, 5);
}

function formatViews(viewCount: string): string {
  const num = parseInt(viewCount);
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}