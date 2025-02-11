import Toast, { ToastType } from 'react-native-toast-message';

type ShowMessageProps = {
  message: string;
  type: ToastType;
};

export const showMessage = ({ message, type }: ShowMessageProps) => {
  Toast.show({
    text1: message,
    type,
  });
};
