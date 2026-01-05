import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTranslation } from '@hooks/useTranslation';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        onPress={() => changeLanguage('en')} 
        style={[styles.button, i18n.language === 'en' && styles.activeButton]}
      >
        <Text style={[styles.text, i18n.language === 'en' && styles.activeText]}>EN</Text>
      </TouchableOpacity>
      <View style={styles.divider} />
      <TouchableOpacity 
        onPress={() => changeLanguage('fr')} 
        style={[styles.button, i18n.language === 'fr' && styles.activeButton]}
      >
        <Text style={[styles.text, i18n.language === 'fr' && styles.activeText]}>FR</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    padding: 2,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  activeButton: {
    backgroundColor: '#007AFF',
  },
  text: {
    color: '#666',
    fontWeight: '500',
  },
  activeText: {
    color: 'white',
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: '#ccc',
  },
});

export default LanguageSwitcher;