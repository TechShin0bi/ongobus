import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TextInput } from '@components/common/TextInput';
import { useTranslation } from '../../hooks/useTranslation';

type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

type SignupScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const SignupScreen = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const { t } = useTranslation();

  const validateForm = () => {
    if (!fullName.trim()) {
      Alert.alert(t('common.error'), t('auth.signup.errors.fullName'));
      return false;
    }
    if (!email.includes('@')) {
      Alert.alert(t('common.error'), t('auth.signup.errors.email'));
      return false;
    }
    if (phone.length < 10) {
      Alert.alert(t('common.error'), t('auth.signup.errors.phone'));
      return false;
    }
    if (password.length < 6) {
      Alert.alert(t('common.error'), t('auth.signup.errors.passwordLength'));
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert(t('common.error'), t('auth.signup.errors.passwordMatch'));
      return false;
    }
    return true;
  };

  const handleSignup = () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Signup data:', { fullName, email, phone, password });
      // On successful signup:
      // navigation.replace('VerifyEmail', { email });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t('auth.signup.title')}</Text>
          <View style={{ width: 30 }} /> // For layout balance
        </View>

        <View style={styles.formContainer}>
          <TextInput
            leftIcon={{ name: 'person', library: 'ionicon' }}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            placeholder={t('auth.signup.fullName')}
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />

          <TextInput
            leftIcon={{ name: 'mail', library: 'ionicon' }}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            placeholder={t('auth.login.email')}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <TextInput
            leftIcon={{ name: 'call', library: 'ionicon' }}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            placeholder={t('auth.signup.phone')}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <TextInput
            leftIcon={{ name: 'lock-closed', library: 'ionicon' }}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            placeholder={t('auth.login.password')}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TextInput
            leftIcon={{ name: 'lock-closed', library: 'ionicon' }}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            placeholder={t('auth.signup.confirmPassword')}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <TouchableOpacity 
            style={[styles.button, styles.signupButton, isLoading && styles.buttonDisabled]}
            onPress={handleSignup}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? t('common.loading') : t('auth.signup.signupButton')}
            </Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>{t('auth.signup.haveAccount')} </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>{t('auth.signup.login')}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.termsText}>
            By signing up, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFAC1C',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    height: 50,
    fontSize: 16,
    paddingHorizontal: 15,
    flex: 1,
  },
  hintText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  signupButton: {
    backgroundColor: '#FFAC1C',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#a0c4ff',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  loginText: {
    color: '#666',
  },
  loginLink: {
    color: '#FFAC1C',
    fontWeight: '600',
  },
  termsText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 16,
  },
});

export default SignupScreen;