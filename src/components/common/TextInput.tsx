import React, { useState } from 'react';
import { 
  View, 
  TextInput as RNTextInput, 
  TouchableOpacity, 
  StyleSheet, 
  TextInputProps as RNTextInputProps,
  StyleProp,
  ViewStyle,
  TextStyle
} from 'react-native';
import Icon, { IconLibrary } from './Icon';

type TextInputProps = RNTextInputProps & {
  leftIcon?: { name: string; library?: IconLibrary };
  rightIcon?: { name: string; library?: IconLibrary };
  secureTextEntry?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  iconSize?: number;
  iconColor?: string;
};
export const TextInput: React.FC<TextInputProps> = ({
  leftIcon,
  rightIcon,
  secureTextEntry = false,
  containerStyle,
  inputStyle,
  iconSize = 24,
  iconColor = '#666',
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  const toggleSecureEntry = () => {
    setIsSecure(!isSecure);
  };

  return (
    <View style={[styles.container, containerStyle, isFocused && styles.focusedContainer]}>
      {leftIcon && (
        <View style={styles.iconContainer}>
          <Icon 
            name={leftIcon.name} 
            size={iconSize} 
            color={iconColor} 
            library={leftIcon.library}
          />
        </View>
      )}
      <RNTextInput
        style={[styles.input, inputStyle]}
        secureTextEntry={isSecure}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
      {(rightIcon || secureTextEntry) && (
        <TouchableOpacity 
          style={styles.iconContainer}
          onPress={secureTextEntry ? toggleSecureEntry : undefined}
          disabled={!secureTextEntry}
        >
          <Icon
            name={secureTextEntry ? (isSecure ? 'eye-off-outline' : 'eye-outline') : rightIcon?.name || ''} 
            size={iconSize} 
            color={iconColor}
            library={ isSecure ? 'ionicon' : rightIcon?.library || 'ionicon'} 
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
    backgroundColor: '#fff',
  },
  focusedContainer: {
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 8,
    fontSize: 16,
  },
  iconContainer: {
    padding: 4,
  },
});
