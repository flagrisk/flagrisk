import React, { useCallback, useRef, useState } from 'react';
import { Modal, View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { SwiperFlatListRefProps } from 'react-native-swiper-flatlist/src/components/SwiperFlatList/SwiperFlatListProps';

import { WelcomeSlide, WelcomeSlideProps } from './WelcomeSlide';

type ScrollIndex = { index: number; animated?: boolean }; // DUPLICATED
export const WelcomeSlides = () => {
  const [isModalVisible, setModalVisible] = useState(true);
  const swiperRef = useRef<SwiperFlatListRefProps>(null);

  const onSkip = () => setModalVisible(false);

  const scrollToIndex = useCallback((scrollIndex: ScrollIndex) => {
    swiperRef.current?.scrollToIndex(scrollIndex);
  }, []);

  const welcomeSlides: WelcomeSlideProps[] = [
    {
      title: 'Receive Alerts',
      description: 'Receive real-time notification about on-going safety concerns.',
      imageUrl: 'https://source.unsplash.com/400x400/?safety',
      nextButtonLabel: 'Next',
      onPressNext: () => {
        scrollToIndex({ index: 1 });
      },
      onSkip,
    },
    {
      title: 'Send Alerts',
      description: 'Send real-time intel about on-going safety concerns.',
      imageUrl: 'https://source.unsplash.com/400x400/?alert',
      nextButtonLabel: 'Next',
      onPressNext: () => scrollToIndex({ index: 2 }),
      onSkip,
    },
    {
      title: 'Safe network',
      description: 'Build a network of friends always informed about each other',
      nextButtonLabel: 'Get Started',
      imageUrl: 'https://source.unsplash.com/400x400/?network',
      onPressNext: () => setModalVisible(false),
      onSkip,
    },
  ];

  return (
    <>
      <TouchableOpacity style={styles.triggerButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.triggerButtonText}>Open Welcome Slides</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.container}>
          <SwiperFlatList
            ref={swiperRef}
            showPagination
            data={welcomeSlides}
            renderItem={({ item }: { item: WelcomeSlideProps }) => (
              <WelcomeSlide {...item} key={item.title} />
            )}
          />
        </View>
      </Modal>
    </>
  );
};

const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  text: { fontSize: width * 0.5, textAlign: 'center' },
  closeButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: 'tomato',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  triggerButton: {
    marginTop: 50,
    alignSelf: 'center',
    backgroundColor: 'teal',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  triggerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
