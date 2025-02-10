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
      image: require('../../assets/onboarding-slide-1.jpeg'),
      nextButtonLabel: 'Next',
      onPressNext: () => {
        scrollToIndex({ index: 1 });
      },
      onSkip,
    },
    {
      title: 'Send Alerts',
      description: 'Send real-time intel about on-going safety concerns.',
      image: require('../../assets/onboarding-slide-2.jpeg'),
      nextButtonLabel: 'Next',
      onPressNext: () => scrollToIndex({ index: 2 }),
      onSkip,
    },
    {
      title: 'Safe network',
      description: 'Build a network of friends always informed about each other',
      nextButtonLabel: 'Get Started',
      image: require('../../assets/onboarding-slide-3.jpeg'),
      onPressNext: () => setModalVisible(false),
      onSkip,
    },
  ];

  return (
    <>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Text>Open Welcome Slides</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={false}
        className="h-full"
        id="modal"
        onRequestClose={() => setModalVisible(false)}>
        <View className="flex h-full">
          <SwiperFlatList
            ref={swiperRef}
            showPagination
            data={welcomeSlides}
            style={{
              height: Dimensions.get('window').height,
            }}
            className="h-full"
            id="swiper"
            renderItem={({ item }: { item: WelcomeSlideProps }) => (
              <WelcomeSlide {...item} key={item.title} />
            )}
          />
        </View>
      </Modal>
    </>
  );
};
