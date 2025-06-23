import React, { useState } from 'react';
import { View, Image, TouchableOpacity, ScrollView, Text, StyleSheet } from 'react-native';
import ImageViewing from 'react-native-image-viewing';

export const RiskImages = ({ images }: { images: string[] }) => {
  const [visible, setIsVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const imageSources = images.map((uri) => ({ uri }));

  return (
    <>
      <Text style={styles.title}>Medias</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', padding: 8, gap: 8 }}>
          {images.map((image, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setSelectedIndex(index);
                setIsVisible(true);
              }}>
              <Image
                source={{ uri: image }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 8,
                }}
              />
            </TouchableOpacity>
          ))}

          <ImageViewing
            images={imageSources}
            imageIndex={selectedIndex}
            visible={visible}
            onRequestClose={() => setIsVisible(false)}
            presentationStyle="overFullScreen"
            backgroundColor="black"
          />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 16,
    color: '#FFF',
  },
});
