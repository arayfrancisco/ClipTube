import { Creator, VideoItem } from '../types';

export const creators: Creator[] = [
  {
    id: 'c1',
    name: 'Alex Gamer',
    username: 'alexplays',
    avatar: 'https://i.pravatar.cc/200?img=12',
    followers: 1204,
  },
  {
    id: 'c2',
    name: 'Luna Beats',
    username: 'lunabeats',
    avatar: 'https://i.pravatar.cc/200?img=32',
    followers: 980,
  },
];

export const videos: VideoItem[] = [
  {
    id: 'v1',
    creatorId: 'c1',
    title: 'Clip épico de ranked',
    description: 'Un clutch rápido para el feed.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnail: 'https://picsum.photos/500/900?random=1',
    likes: 240,
    comments: 31,
    type: 'clip',
    linkedFullVideoId: 'v2',
  },
  {
    id: 'v2',
    creatorId: 'c1',
    title: 'Partida completa + análisis',
    description: 'Gameplay completo con explicación.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://picsum.photos/500/900?random=2',
    likes: 510,
    comments: 78,
    type: 'full',
  },
  {
    id: 'v3',
    creatorId: 'c2',
    title: 'Beat corto del día',
    description: 'Preview del tema nuevo.',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://picsum.photos/500/900?random=3',
    likes: 180,
    comments: 15,
    type: 'clip',
  },
];

export function getCreatorById(id: string) {
  return creators.find((creator) => creator.id === id);
}

export function getVideoById(id: string) {
  return videos.find((video) => video.id === id);
}

export function getVideosByCreator(creatorId: string) {
  return videos.filter((video) => video.creatorId === creatorId);
}