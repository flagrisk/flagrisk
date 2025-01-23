import { Dimensions, Text, View, Image } from 'react-native';

import { Button } from '../Button';

export type WelcomeSlideProps = {
  imageUrl: string;
  title: string;
  description: string;
  nextButtonLabel: string;
  onPressNext: () => void;
  onSkip: () => void;
};

const { width } = Dimensions.get('window');

export const WelcomeSlide = ({
  title,
  description,
  nextButtonLabel,
  imageUrl,
  onSkip,
  onPressNext,
}: WelcomeSlideProps) => {
  console.log({ width });
  return (
    <View
      style={{
        width,
      }}
      className={`h-full w-[${width}px] items-center justify-center bg-white`}>
      {imageUrl && <Image source={{ uri: imageUrl }} className="mb-4 h-40 w-40" />}
      <Text className="mb-2 text-center text-xl font-bold">{title}</Text>
      <Text className="mb-6 text-center text-base text-gray-600">{description}</Text>
      <Button title={nextButtonLabel} onPress={onPressNext} />
      <Button title="Skip " onPress={onSkip} />
    </View>
  );
};
