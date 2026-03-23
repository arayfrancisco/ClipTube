import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { colors } from '../../constants/theme';

export default function UploadScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'clip' | 'full'>('clip');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Subir video</Text>

      <TextInput
        placeholder="Título"
        placeholderTextColor={colors.muted}
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Descripción"
        placeholderTextColor={colors.muted}
        value={description}
        onChangeText={setDescription}
        multiline
        style={[styles.input, styles.textarea]}
      />

      <View style={styles.row}>
        <Pressable
          style={[styles.typeButton, type === 'clip' && styles.typeButtonActive]}
          onPress={() => setType('clip')}
        >
          <Text style={styles.typeText}>Clip</Text>
        </Pressable>

        <Pressable
          style={[styles.typeButton, type === 'full' && styles.typeButtonActive]}
          onPress={() => setType('full')}
        >
          <Text style={styles.typeText}>Completo</Text>
        </Pressable>
      </View>

      <Pressable
        style={styles.uploadButton}
        onPress={() => Alert.alert('MVP', 'Luego conectamos selección real de video y backend')}
      >
        <Text style={styles.uploadButtonText}>Seleccionar y subir</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 20,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 20,
    marginTop: 24,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    color: colors.text,
    padding: 14,
    fontSize: 16,
    marginBottom: 14,
  },
  textarea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  typeButton: {
    flex: 1,
    backgroundColor: colors.card2,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: colors.primary,
  },
  typeText: {
    color: colors.text,
    fontWeight: '800',
  },
  uploadButton: {
    marginTop: 10,
    backgroundColor: colors.secondary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 16,
  },
});