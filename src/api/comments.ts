export interface Comment {
  id: string;
  videoId: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  replies: Reply[];
}

export interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
}

export async function fetchComments(videoId: string): Promise<Comment[]> {
  try {
    const response = await fetch('/src/data/comments.json');
    const comments = await response.json();
    return comments.filter((comment: Comment) => comment.videoId === videoId);
  } catch (error) {
    console.error('Error fetching comments:', error);
    return [];
  }
}

export async function fetchChannels() {
  try {
    const response = await fetch('/src/data/channels.json');
    return await response.json();
  } catch (error) {
    console.error('Error fetching channels:', error);
    return [];
  }
}