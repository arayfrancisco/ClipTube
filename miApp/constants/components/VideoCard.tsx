import { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import FeedActions from './FeedActions';

type Creator = {
  id: string;
  name: string;
  username: string;
  avatar: string;
};

type VideoItem = {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  likes: number;
  comments: number;
};

type Props = {
  video: VideoItem;
  creator: Creator;
};

export default function VideoCard({ video, creator }: Props) {
  const [liked, setLiked] = useState(false);

  const likesCount = useMemo(() => {
    return liked ? video.likes + 1 : video.likes;
  }, [liked, video.likes]);

  return (
    <View style={styles.card}>
      <View style={styles.fakeVideo}>
        <Text style={styles.fakeVideoText}>Video</Text>
      </View>

      <View style={styles.overlay}>
        <View style={styles.info}>
          <View style={styles.creatorRow}>
            <Image source={{ uri: creator.avatar }} style={styles.avatar} />
            <View>
              <Text style={styles.name}>{creator.name}</Text>
              <Text style={styles.username}>@{creator.username}</Text>
            </View>
          </View>

          <Text style={styles.title}>{video.title}</Text>
          <Text style={styles.description}>{video.description}</Text>

          <Pressable style={styles.fullButton}>
            <Text style={styles.fullButtonText}>Ver video completo</Text>
          </Pressable>
        </View>

        <FeedActions
          liked={liked}
          likes={likesCount}
          comments={video.comments}
          onToggleLike={() => setLiked(!liked)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#0F0F14',
  },
  fakeVideo: {
    flex: 1,
    backgroundColor: '#1E2230',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fakeVideoText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  overlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  info: {
    flex: 1,
    paddingRight: 16,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  username: {
    color: '#B0B7C3',
    fontSize: 13,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 6,
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 10,
  },
  fullButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#7C5CFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  fullButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});