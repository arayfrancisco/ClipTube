export type Creator = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  followers: number;
};

export type VideoItem = {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  likes: number;
  comments: number;
  type: 'clip' | 'full';
  linkedFullVideoId?: string;
};