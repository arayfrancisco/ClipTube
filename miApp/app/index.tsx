import { StyleSheet, View } from 'react-native';
import VideoCard from '../components/VideoCard';

const creator = {
  id: '1',
  name: 'Alex Gamer',
  username: 'alexplays',
  avatar: 'https://i.pravatar.cc/150?img=12',
};

const video = {
  id: '1',
  creatorId: '1',
  title: 'Mi primer clip',
  description: 'Este es un clip de prueba para ClipTube.',
  likes: 120,
  comments: 24,
};

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <VideoCard video={video} creator={creator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});