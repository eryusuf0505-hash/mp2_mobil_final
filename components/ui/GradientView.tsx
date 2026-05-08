import React from 'react';
import { StyleSheet, ViewProps, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/theme';

interface GradientViewProps extends ViewProps {
  colors?: readonly [string, string, ...string[]];
  style?: ViewStyle;
}

export const GradientView: React.FC<GradientViewProps> = ({ 
  colors = [Colors.dark.primary, Colors.dark.secondary], 
  style, 
  children,
  ...props 
}) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, style]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1 kaldırıldı, artık dışarıdan gelen stile göre boyutlanacak
  },
});
