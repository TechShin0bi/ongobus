import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { useTranslation } from 'react-i18next';

interface OnboardingSlideProps {
  title: string;
  description: string;
  image: ImageSourcePropType;
  style?: object;
}

const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  title,
  description,
  image,
  style,
}) => {
  const { t } = useTranslation();
  
  return (
    <View style={[styles.container, style]}>
      <View style={styles.imageContainer}>
        <Image 
        source={image} 
        style={styles.image} 
        resizeMode="contain"
         />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  imageContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  image: {
    width: '80%',
    height: '60%',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFAC1C',
    aspectRatio: 1,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default OnboardingSlide;
