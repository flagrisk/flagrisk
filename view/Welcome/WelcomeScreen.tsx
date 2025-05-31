import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
} from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';

import { useWelcomeScreensStatus } from '~/lib/hooks/useWelcomeScreensStatus';

const { width } = Dimensions.get('window');

type Slide = {
  title: string;
  description: string;
  image: any;
};

const slides: Slide[] = [
  {
    title: 'Receive Alerts',
    description: 'Receive real-time notification about on-going safety concerns.',
    image: require('../../assets/images/welcome-1.jpeg'),
  },
  {
    title: 'Send Alerts',
    description: 'Send real-time intel about on-going safety concerns. ',
    image: require('../../assets/images/welcome-2.jpeg'),
  },
  {
    title: 'Safe network',
    description: 'Build a network of friends always informed about each other',
    image: require('../../assets/images/welcome-3.jpeg'),
  },
];

export const WelcomeScreen = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<ICarouselInstance>(null);
  const { setWelcomeScreensAsSeen } = useWelcomeScreensStatus();

  const renderSlide = ({ item }: { item: Slide }) => (
    <ImageBackground source={item.image} style={styles.slide}>
      <LinearGradient
        colors={['rgba(18, 7, 7, 0.95)', 'rgba(18, 7, 7, 0.8)']}
        style={styles.gradient}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </LinearGradient>
    </ImageBackground>
  );

  const closeWelcomeScreens = () => {
    setWelcomeScreensAsSeen();
    router.push('/signup');
  };

  const handleNext = () => {
    if (activeSlide === slides.length - 1) {
      closeWelcomeScreens();
    } else {
      carouselRef.current?.scrollTo?.({ index: activeSlide + 1, animated: true });
      setActiveSlide(activeSlide + 1);
    }
  };

  return (
    <View style={styles.container}>
      <Carousel
        ref={carouselRef}
        data={slides}
        renderItem={renderSlide}
        width={width}
        height={812}
        onSnapToItem={setActiveSlide}
        loop={false}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === activeSlide ? styles.activeDot : null]} />
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {activeSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={closeWelcomeScreens}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  slide: {
    width,
    height: 812,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    padding: 30,
  },
  contentContainer: {
    marginTop: 60,
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textAlign: 'left',
  },
  description: {
    fontSize: 16,
    color: '#999999',
    lineHeight: 24,
    textAlign: 'left',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 30,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#666666',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 12,
    height: 12,
    backgroundColor: '#BAC848',
  },
  button: {
    backgroundColor: '#BAC848',
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#0E0E10',
    fontSize: 16,
    fontWeight: '600',
  },
  skipText: {
    color: '#BAC848',
    fontSize: 16,
    textAlign: 'center',
  },
});
