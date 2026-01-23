import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Feather } from '@react-native-vector-icons/feather';
import { AntDesign } from '@react-native-vector-icons/ant-design';
import { Entypo } from '@react-native-vector-icons/entypo';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';


export type IconLibrary =
  | 'material'
  | 'font-awesome'
  | 'ionicon'
  | 'feather'
  | 'ant-design'
  | 'entypo'
  | 'material-design-icons';

export type IconProps = {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  library?: IconLibrary;
  testID?: string;
};

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = '#000',
  style,
  library = 'material',
  testID,
}) => {
  const props = {
    name,
    size,
    color,
    style,
    testID,
  };

  switch (library) {
    case 'material':
      return <MaterialIcons {...props} name={name as any} />;
    case 'font-awesome':
      return <FontAwesome {...props} name={name as any} />;
    case 'ionicon':
      return <Ionicons {...props} name={name as any} />;
    case 'feather':
      return <Feather {...props} name={name as any} />;
    case 'ant-design':
      return <AntDesign {...props} name={name as any} />;
    case 'entypo':
      return <Entypo {...props} name={name as any} />;
    case 'material-design-icons':
      return <MaterialDesignIcons {...props} name={name as any} />;
      default:
      return <MaterialIcons {...props} name={name as any} />;
  }
};

export default Icon;
