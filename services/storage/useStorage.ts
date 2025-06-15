import { decode } from 'base64-arraybuffer';
import * as FileSystem from 'expo-file-system';
import mime from 'mime';

import { AlertProfilingMedia } from '../database/alertRepository/useCreateAlert';

import { supabaseClient } from '~/lib/utils/supabaseClient';

const STORAGE_BUCKET = 'alerts';

export const useStorage = () => {
  const uploadFile = async (file: AlertProfilingMedia): Promise<string> => {
    try {
      const fileExt = file.uri.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const mimeType = mime.getType(file.uri) || 'application/octet-stream';

      const base64 = await FileSystem.readAsStringAsync(file.uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const arrayBuffer = decode(base64);

      // ✅ Upload to Supabase
      const { error } = await supabaseClient.storage
        .from(STORAGE_BUCKET)
        .upload(fileName, arrayBuffer, {
          contentType: mimeType,
        });

      if (error) throw error;

      const {
        data: { publicUrl },
      } = supabaseClient.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  const uploadMultipleFiles = (files: AlertProfilingMedia[]) => Promise.all(files.map(uploadFile));

  return { uploadFile, uploadMultipleFiles };
};
