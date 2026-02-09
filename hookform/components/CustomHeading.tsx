import * as React from 'react';
import {View, Text, TextStyle, ViewStyle} from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  titleStyle: TextStyle;
  subtitleStyle: TextStyle;
  containerStyle?: ViewStyle;
};

export default function CustomHeading({
  title,
  subtitle,
  titleStyle,
  subtitleStyle,
  containerStyle,
}: Props) {
  return (
    <View style={containerStyle}>
      <Text style={titleStyle}>{title}</Text>
      <Text style={subtitleStyle}>{subtitle}</Text>
    </View>
  );
}
