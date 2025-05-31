import { Ionicons } from '@expo/vector-icons';
import {
  CameraView as ExpoCamera,
  CameraType,
  useCameraPermissions,
  CameraView as ExpoCameraView,
} from 'expo-camera';
import React, { useState, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Modal } from 'react-native';

import { AlertProfilingMedia } from './AlertProfilingSheet/hooks/useAlertProfilingForm';

interface CameraViewProps {
  visible: boolean;
  onClose: () => void;
  onCapture: (media: AlertProfilingMedia) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ visible, onClose, onCapture }) => {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isRecording, setIsRecording] = useState(false);
  const cameraRef = useRef<ExpoCameraView>(null);

  if (!permission) {
    // Camera permissions are still loading
    return null;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet
    return (
      <Modal visible={visible} animationType="slide" style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.text}>We need your permission to show the camera</Text>
          <TouchableOpacity style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Grant Permission</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  const toggleCameraType = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  const startRecording = async () => {
    if (cameraRef.current) {
      setIsRecording(true);
      try {
        const video = await cameraRef.current.recordAsync();
        const videoUri = video?.uri;
        if (videoUri) {
          onCapture({ uri: videoUri });
        }
      } catch (error) {
        console.error('Failed to record video:', error);
      }
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (cameraRef.current && isRecording) {
      cameraRef.current.stopRecording();
    }
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        onCapture(photo);
        onClose();
      } catch (error) {
        console.error('Failed to take picture:', error);
      }
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <ExpoCamera ref={cameraRef} style={styles.camera} facing={facing}>
          <View style={styles.controlsContainer}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#FFF" />
            </TouchableOpacity>

            <View style={styles.controls}>
              <TouchableOpacity style={styles.button} onPress={toggleCameraType}>
                <Ionicons name="camera-reverse-outline" size={24} color="#FFF" />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.captureButton, isRecording && styles.recordingButton]}
                onPress={isRecording ? stopRecording : takePicture}
                onLongPress={startRecording}>
                <View style={[styles.captureInner, isRecording && styles.recordingInner]} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.button}>
                <Ionicons name="flash-outline" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        </ExpoCamera>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0E0E10',
  },
  camera: {
    flex: 1,
  },
  controlsContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 20,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 40,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  text: {
    color: '#FFF',
    fontSize: 16,
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#000',
  },
  recordingButton: {
    backgroundColor: '#FF4A4A',
  },
  recordingInner: {
    backgroundColor: '#FF4A4A',
    width: 32,
    height: 32,
    borderRadius: 6,
  },
});
