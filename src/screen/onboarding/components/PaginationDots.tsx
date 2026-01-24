import React from 'react';
import { View, StyleSheet } from 'react-native';

interface PaginationDotsProps {
  totalDots: number;
  activeIndex: number;
}

const PaginationDots: React.FC<PaginationDotsProps> = ({ totalDots, activeIndex }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalDots }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex && styles.activeDot,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: '#FFAC1C',
  },
});

export default PaginationDots;
