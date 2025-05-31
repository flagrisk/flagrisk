import { Ionicons } from '@expo/vector-icons';
import { View, Text, Image, TouchableOpacity } from 'react-native';

import { AlertProfilingMedia } from './hooks/useAlertProfilingForm';
import { styles } from './styles';

const PROGRESS = 100;

const getFileSize = (media: AlertProfilingMedia) => {
  if ('fileSize' in media) {
    return `${((media.fileSize ?? 0) / 1024).toFixed(2)} KB`;
  }
  return '';
};

export const UploadedMedia = ({
  media,
  handleRemoveMedia,
}: {
  media: AlertProfilingMedia;
  handleRemoveMedia: () => void;
}) => {
  console.log({ media });
  const filename = media.uri.split('/').pop() || '';
  const fileSize = getFileSize(media);

  return (
    <View style={styles.uploadedMediaContainer}>
      <View style={styles.uploadedMediaContent}>
        <View style={styles.uploadedMediaInfo}>
          <View style={styles.uploadedMediaThumbnail}>
            <Image source={{ uri: media.uri }} style={styles.thumbnailImage} />
          </View>
          <View style={styles.uploadedMediaDetails}>
            <Text style={styles.uploadedMediaFilename}>{filename}</Text>
            <Text style={styles.uploadedMediaSize}>{fileSize}</Text>
          </View>
        </View>
        <View style={styles.uploadedMediaProgress}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${PROGRESS}%` }]} />
          </View>
          <Text style={styles.progressText}>{PROGRESS}%</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={handleRemoveMedia}>
        <Ionicons name="trash-outline" size={16} color="#A6A6A6" />
      </TouchableOpacity>
    </View>
  );
};
