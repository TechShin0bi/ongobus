import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { useTranslation } from '@hooks/useTranslation';
import { TouchableOpacity } from 'react-native-gesture-handler';

export const HelpScreen = () => {
  const { t } = useTranslation();

  const contactSupport = () => {
    // In a real app, this would open an email client or chat
    Linking.openURL('mailto:support@ongobus.com');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{t('help.title')}</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('help.faq')}</Text>
        <Text style={styles.sectionText}>{t('help.faqPlaceholder')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('help.contactUs')}</Text>
        <TouchableOpacity onPress={contactSupport} style={styles.button}>
          <Text style={styles.buttonText}>{t('help.contactSupport')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionText: {
    color: '#666',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default HelpScreen;
