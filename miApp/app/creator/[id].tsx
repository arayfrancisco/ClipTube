import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/theme';
import { getCreatorById, getVideosByCreator } from '../../data/mock';

export default function CreatorScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const creator = getCreatorById(id ?? '');
  if (!creator) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Creador no encontrado</Text>
      </View>
    );
  }

  const creatorVideos = getVideosByCreator(creator.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: creator.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{creator.name}</Text>
        <Text style={styles.username}>@{creator.username}</Text>
        <Text style={styles.followers}>{creator.followers} seguidores</Text>
      </View>

      <Text style={styles.sectionTitle}>Videos</Text>

      {creatorVideos.map((video) => (
        <Pressable
          key={video.id}
          style={styles.videoItem}
          onPress={() => router.push(`/video/${video.id}`)}
        >
          <Image source={{ uri: video.thumbnail }} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.videoTitle}>{video.title}</Text>
            <Text style={styles.meta}>
              {video.type === 'clip' ? 'Clip' : 'Completo'} • {video.likes} likes
            </Text>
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
    padding: 16,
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
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 12,
  },
  username: {
    color: colors.muted,
    marginTop: 4,
  },
  followers: {
    color: colors.secondary,
    marginTop: 8,
    fontWeight: '800',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 22,
    marginBottom: 12,
  },
  videoItem: {
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  thumb: {
    width: 120,
    height: 80,
    borderRadius: 12,
  },
  videoTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },
});