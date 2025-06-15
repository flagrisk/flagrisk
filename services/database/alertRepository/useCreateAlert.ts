import { useMutation } from '@tanstack/react-query';
import { CameraCapturedPicture } from 'expo-camera';
import { ImagePickerAsset } from 'expo-image-picker';

import { TablesInsert } from '~/lib/database.types';
import { supabaseClient } from '~/lib/utils/supabaseClient';
import { useStorage } from '~/services/storage/useStorage';
import { useInvalidateAlerts } from '~/view/Tracker/hooks/useAlerts';

export type AlertProfilingMedia = ImagePickerAsset | CameraCapturedPicture | { uri: string };

type CreateAlertParams = Omit<TablesInsert<'alert'>, 'medias'> & {
  medias: AlertProfilingMedia[];
};

type CreateAlertMutationParams = {
  alert: CreateAlertParams;
  onSuccess: () => void;
};

export const useCreateAlert = () => {
  const { invalidateAlerts } = useInvalidateAlerts();
  const { uploadMultipleFiles } = useStorage();

  const { mutate: createAlert, isPending } = useMutation({
    mutationFn: async ({ alert }: CreateAlertMutationParams) => {
      const mediaUrls = await uploadMultipleFiles(alert.medias);

      const alertData = {
        ...alert,
        medias: mediaUrls,
      };

      const response = await supabaseClient.from('alert').insert(alertData).select();
      return response.data;
    },
    onSuccess: (_, { onSuccess }) => {
      invalidateAlerts();
      onSuccess();
    },
  });

  return { createAlert, isAlertCreationPending: isPending };
};
