import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface ActionButtonsProps {
  onSkip: () => void;
  onNext: () => void;
  isLast: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ onSkip, onNext, isLast }) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
        <Text style={styles.skipText}>{t('onboarding.buttons.skip')}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={onNext}
        activeOpacity={0.8}
      >
        <Text style={styles.nextButtonText}>
          {isLast
            ? t('onboarding.buttons.getStarted')
            : t('onboarding.buttons.next')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  skipButton: {
    borderColor: '#FFAC1C',
    borderWidth: 2,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    minWidth: 160,
    alignItems: 'center',
  },
  skipText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  nextButton: {
    backgroundColor: '#FFAC1C',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    minWidth: 160,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ActionButtons;
