import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

export const GlowBackground = () => {
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0f172a' }]}>
      {/* Mavi Parlayan Daire */}
      <View style={[
        styles.orb, 
        { 
          backgroundColor: '#3b82f6', 
          top: -height * 0.2, 
          left: -width * 0.3,
          opacity: 0.3
        }
      ]} />
      
      {/* Pembe/Mor Parlayan Daire */}
      <View style={[
        styles.orb, 
        { 
          backgroundColor: '#ec4899', 
          bottom: height * 0.1, 
          right: -width * 0.3,
          opacity: 0.2
        }
      ]} />

      <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFill} />
    </View>
  );
};

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    width: width * 1.8,
    height: width * 1.8,
    borderRadius: (width * 1.8) / 2,
  },
});
