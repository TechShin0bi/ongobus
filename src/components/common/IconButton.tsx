import React from 'react';
import { TouchableOpacity, StyleSheet, View, ViewStyle, StyleProp, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';

type IconButtonProps = {
  icon: React.ReactNode;
  onPress: () => void;
  badgeCount?: number;
  style?: StyleProp<ViewStyle>;
  badgeStyle?: StyleProp<ViewStyle>;
};

export const IconButton = ({ 
  icon, 
  onPress, 
  badgeCount, 
  style,
  badgeStyle 
}: IconButtonProps) => {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[styles.container, style]}
      activeOpacity={0.7}
    >
      {icon}
      {badgeCount !== undefined && badgeCount > 0 && (
        <View 
          style={[
            styles.badge,
            { backgroundColor: colors.notification },
            badgeStyle
          ]}
        >
          <Text style={styles.badgeText}>
            {badgeCount > 9 ? '9+' : badgeCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});