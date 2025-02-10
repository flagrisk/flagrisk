import { useAssets } from 'expo-asset';
import { Dimensions, Text, View, Image, ImageBackground } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Container } from '../Container';
import { Button } from '../ui/button';

export type WelcomeSlideProps = {
  image: number;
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
  image,
  onSkip,
  onPressNext,
}: WelcomeSlideProps) => {
  return (
    <ImageBackground
      id="image-background"
      source={image}
      resizeMode="contain"
      className="h-vh justify-center">
      <View
        style={{
          width,
        }}
        className={`h-full w-[${width}px] font p-10`}>
        <View className="flex flex-1">
          <View className="flex flex-1 gap-4">
            <Text className="text-[36px] text-xl font-bold text-white">{title}</Text>
            <Text className="text-[14px] text-base text-[#999999] text-gray-600">
              {description}
            </Text>
          </View>
          <View>
            <Button className="w-full" onPress={onPressNext}>
              {nextButtonLabel}
            </Button>
            <Button variant="link" className="w-full text-primary" onPress={onSkip}>
              Skip
            </Button>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};
