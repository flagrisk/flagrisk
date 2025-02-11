import Toast, { ToastType } from 'react-native-toast-message';

type ShowMessageProps = {
  type: ToastType;
  message: string;
  description?: string;
};

export const showMessage = ({ message, description, type }: ShowMessageProps) => {
  Toast.show({
    text1: message,
    text2: description,
    type,
  });
};
