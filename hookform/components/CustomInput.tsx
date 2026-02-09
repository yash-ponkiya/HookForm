import * as React from 'react';
import { TextInput, TextStyle, TextInputProps, StyleSheet } from 'react-native';

type Props = TextInputProps & {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  style?: TextStyle | any;
};

const CustomInput = React.forwardRef<TextInput, Props>(
  ({ placeholder, value, onChangeText, secureTextEntry, style, ...rest }, ref) => {
    return (
      <TextInput
        ref={ref}
        placeholder={placeholder}
        style={[styles.input, style]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        {...rest}
      />
    );
  },
);

export default CustomInput;

const styles = StyleSheet.create({
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 12,
    fontSize: 16,
  },
});
