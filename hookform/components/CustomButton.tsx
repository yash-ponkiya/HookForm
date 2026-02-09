import * as React from 'react';
import {TouchableOpacity, Text, ViewStyle, TextStyle} from 'react-native';

type Props = {
  title: string;
  onPress?: () => void;
  style: ViewStyle;
  textStyle: TextStyle;
};

export default function CustomButton({title, onPress, style, textStyle}: Props) {
  return (
    <TouchableOpacity style={style} onPress={onPress}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
}
