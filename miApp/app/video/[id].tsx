import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { colors } from '../../constants/theme';
import { getCreatorById, getVideoById, videos } from '../../data/mock';

export default function VideoDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const video = getVideoById(id ?? '');
  if (!video) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Video no encontrado</Text>
      </View>
    );
  }

  const creator = getCreatorById(video.creatorId);
  const related = videos.filter((item) => item.id !== video.id).slice(0, 3);

  const player = useVideoPlayer(video.videoUrl, (playerInstance) => {
    playerInstance.play();
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <VideoView
        style={styles.video}
        player={player}
        allowsFullscreen
        nativeControls
        contentFit="contain"
      />

      <Text style={styles.title}>{video.title}</Text>
      <Text style={styles.description}>{video.description}</Text>

      {creator ? (
        <Pressable
          style={styles.creatorCard}
          onPress={() => router.push(`/creator/${creator.id}`)}
        >
          <Image source={{ uri: creator.avatar }} style={styles.avatar} />
          <View>
            <Text style={styles.creatorName}>{creator.name}</Text>
            <Text style={styles.creatorUser}>@{creator.username}</Text>
          </View>
        </Pressable>
      ) : null}

      <Text style={styles.sectionTitle}>Relacionados</Text>

      {related.map((item) => (
        <Pressable
          key={item.id}
          style={styles.relatedItem}
          onPress={() => router.push(`/video/${item.id}`)}
        >
          <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.relatedTitle}>{item.title}</Text>
            <Text style={styles.relatedMeta}>{item.likes} likes</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
  },
  error: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  video: {
    width: '100%',
    height: 260,
    backgroundColor: '#000',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  creatorCard: {
    marginTop: 18,
    marginHorizontal: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  creatorName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  creatorUser: {
    color: colors.muted,
    fontSize: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  relatedItem: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 10,
    flexDirection: 'row',
    gap: 12,
  },
  thumb: {
    width: 120,
    height: 80,
    borderRadius: 12,
  },
  relatedTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  relatedMeta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },
});