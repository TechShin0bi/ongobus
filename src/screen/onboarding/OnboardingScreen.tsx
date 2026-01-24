import React, { useState, useRef, useEffect } from 'react';
import { View, StatusBar, Animated, Easing, StyleSheet, Dimensions, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { beautifulRoadBg, logo, onboardingRoute, onboardingTicket } from '@assets/index';
import OnboardingSlide from './components/OnboardingSlide';
import PaginationDots from './components/PaginationDots';
import ActionButtons from './components/ActionButtons';

type RootStackParamList = {
  Login: undefined;
};

const { width } = Dimensions.get('window');

const OnboardingScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [currentPage, setCurrentPage] = useState(0);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const pages = [
    {
      title: t('onboarding.welcome.title'),
      description: t('onboarding.welcome.description'),
      image: logo,
    },
    {
      title: t('onboarding.plan.title'),
      description: t('onboarding.plan.description'),
      image: onboardingRoute,
    },
    {
      title: t('onboarding.ticketing.title'),
      description: t('onboarding.ticketing.description'),
      image: onboardingTicket,
    },
  ];

  // Animation effect when currentPage changes
  useEffect(() => {
    // Reset animations
    fadeAnim.setValue(0);
    slideAnim.setValue(30);

    // Animate in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
    ]).start();
  }, [currentPage]);

  const handleNext = () => {
    // Animate out
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -30,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (currentPage < pages.length - 1) {
        setCurrentPage(currentPage + 1);
      } else {
        navigation.replace('Login');
      }
    });
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const currentSlide = pages[currentPage];
  const isLastSlide = currentPage === pages.length - 1;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ImageBackground 
        source={beautifulRoadBg}
        style={styles.background}
        resizeMode="cover"
      />
      
      <ActionButtons 
        onSkip={handleSkip} 
        onNext={handleNext} 
        isLast={isLastSlide} 
      />

      <Animated.View 
        style={[
          styles.slideContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }
        ]}
      >
        <OnboardingSlide 
          title={currentSlide.title}
          description={currentSlide.description}
          image={currentSlide.image}
        />
      </Animated.View>

      <PaginationDots 
        totalDots={pages.length} 
        activeIndex={currentPage} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0)',
    paddingTop: 20,
  },
  slideContainer: {
    flex: 1,
    width: '100%',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },
});

export default OnboardingScreen;