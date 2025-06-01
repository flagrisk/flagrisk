import React from 'react';
import { Platform } from 'react-native';
import MapView, { Camera } from 'react-native-maps';

export const useZoom = ({ ref }: { ref: React.RefObject<MapView | null> }) => {
  const handleZoomIn = () => {
    ref.current?.getCamera().then((cam: Camera) => {
      if (Platform.OS === 'android') {
        if (cam.zoom !== undefined) {
          cam.zoom += 1;
        }
      } else {
        if (cam.altitude !== undefined) {
          cam.altitude /= 2;
        }
      }
      ref.current?.animateCamera(cam);
    });
  };

  const handleZoomOut = () => {
    ref.current?.getCamera().then((cam: Camera) => {
      if (Platform.OS === 'android') {
        if (cam.zoom !== undefined) {
          cam.zoom -= 1;
        }
      } else {
        if (cam.altitude !== undefined) {
          cam.altitude *= 2;
        }
      }
      ref.current?.animateCamera(cam);
    });
  };

  return {
    handleZoomIn,
    handleZoomOut,
  };
};
