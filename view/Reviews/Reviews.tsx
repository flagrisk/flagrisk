import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Keyboard,
} from 'react-native';

import { AddReviewSheet } from './AddReviewSheet';
import { ThankYouSheet } from './ThankYouSheet';

type Review = {
  id: number;
  name: string;
  message: string;
  time: string;
  color: string;
};

const initialReviews: Review[] = [
  {
    id: 1,
    name: 'Courtney Henry',
    message:
      'Consequat velit qui adipisicing sunt do rependerit ad laborum tempor ullamco exercitation. Ullamco tempor adipisicing et voluptate duis sit esse aliqua',
    time: '10 mins ago',
    color: '#FF54C1',
  },
  {
    id: 2,
    name: 'Courtney Henry',
    message:
      'Consequat velit qui adipisicing sunt do rependerit ad laborum tempor ullamco exercitation. Ullamco tempor adipisicing et voluptate duis sit esse aliqua',
    time: '5 mins ago',
    color: '#FF54C1',
  },
  {
    id: 3,
    name: 'Courtney Henry',
    message:
      'Consequat velit qui adipisicing sunt do rependerit ad laborum tempor ullamco exercitation. Ullamco tempor adipisicing et voluptate duis sit esse aliqua',
    time: '1 mins ago',
    color: '#FF54C1',
  },
];

export const Reviews = () => {
  const router = useRouter();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const addReviewSheetRef = useRef<BottomSheetMethods | null>(null);
  const thankYouSheetRef = useRef<BottomSheetMethods | null>(null);

  const handleAddReview = useCallback(() => {
    addReviewSheetRef.current?.expand();
  }, []);

  const handleCloseAddReview = useCallback(() => {
    Keyboard.dismiss();
    addReviewSheetRef.current?.close();
  }, []);

  const handleCloseThankYou = useCallback(() => {
    thankYouSheetRef.current?.close();
  }, []);

  const handleSubmitReview = useCallback(
    (message: string) => {
      const newReview: Review = {
        id: reviews.length + 1,
        name: 'Courtney Henry', // This should come from the user's profile
        message,
        time: 'Just now',
        color: '#FF54C1',
      };
      setReviews([newReview, ...reviews]);

      // Dismiss keyboard and close review sheet
      Keyboard.dismiss();
      addReviewSheetRef.current?.close();

      // Show thank you sheet after a delay
      setTimeout(() => {
        thankYouSheetRef.current?.expand();
        setTimeout(() => {
          thankYouSheetRef.current?.close();
        }, 10_000);
      }, 500);
    },
    [reviews]
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Risk Reviews</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {reviews.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.reviewContent}>
              <View style={styles.reviewHeader}>
                <View style={styles.avatarContainer}>
                  <View style={[styles.avatar, { backgroundColor: review.color }]}>
                    <Text style={styles.avatarText}>
                      {review.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')}
                    </Text>
                  </View>
                  <View style={styles.userInfo}>
                    <Text style={styles.userName}>{review.name}</Text>
                    <Text style={styles.timeText}>{review.time}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                  <MaterialCommunityIcons name="dots-vertical" size={24} color="#525252" />
                </TouchableOpacity>
              </View>
              <Text style={styles.messageText}>{review.message}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Write Review Button */}
      <View style={styles.writeReviewContainer}>
        <TouchableOpacity style={styles.writeReviewButton} onPress={handleAddReview}>
          <Text style={styles.writeReviewText}>Write Review</Text>
        </TouchableOpacity>
      </View>

      <AddReviewSheet
        bottomSheetRef={addReviewSheetRef}
        onClose={handleCloseAddReview}
        onSubmit={handleSubmitReview}
      />

      <ThankYouSheet bottomSheetRef={thankYouSheetRef} onClose={handleCloseThankYou} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0D10',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  reviewCard: {
    borderWidth: 1,
    borderColor: '#1A1A1A',
    marginBottom: 12,
  },
  reviewContent: {
    padding: 14,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#0E0D10',
    fontSize: 14,
    fontWeight: '600',
  },
  userInfo: {
    justifyContent: 'center',
  },
  userName: {
    color: '#DFE2E8',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  timeText: {
    color: '#B2B2B3',
    fontSize: 14,
  },
  moreButton: {
    padding: 4,
  },
  messageText: {
    color: '#B2B2B3',
    fontSize: 14,
    lineHeight: 18,
  },
  writeReviewContainer: {
    padding: 20,
  },
  writeReviewButton: {
    backgroundColor: '#BAC84C',
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  writeReviewText: {
    color: '#0E0D10',
    fontSize: 16,
    fontWeight: '600',
  },
});
