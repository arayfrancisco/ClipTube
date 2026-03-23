import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  liked: boolean;
  likes: number;
  comments: number;
  onToggleLike: () => void;
};

export default function FeedActions({
  liked,
  likes,
  comments,
  onToggleLike,
}: Props) {
  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={onToggleLike}>
        <Text style={styles.icon}>{liked ? '❤️' : '🤍'}</Text>
        <Text style={styles.text}>{likes}</Text>
      </Pressable>

      <View style={styles.button}>
        <Text style={styles.icon}>💬</Text>
        <Text style={styles.text}>{comments}</Text>
      </View>

      <View style={styles.button}>
        <Text style={styles.icon}>📤</Text>
        <Text style={styles.text}>Share</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  icon: {
    fontSize: 26,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});