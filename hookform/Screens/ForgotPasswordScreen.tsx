import * as React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { useForm, Controller } from 'react-hook-form';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import CustomHeading from '../components/CustomHeading';
import authStyles from '../styles/authStyles';

type FormValues = { email: string };
const OTP = '123456';
export default function ForgotPasswordScreen() {
  const navigation = useNavigation<any>();

  const { control, handleSubmit, formState } = useForm<FormValues>({
    defaultValues: { email: '' },
  });

  const { errors, isSubmitting } = formState;

  const onSubmit = async (data: FormValues) => {
    try {
      const email = data.email.trim().toLowerCase();
      const raw = await AsyncStorage.getItem('users');
      const users = raw ? JSON.parse(raw) : [];

      const found = users.find((u: any) => u.email === email);

      if (!found) {
        Toast.show({
          type: 'error',
          text1: 'Email not found',
          text2: 'No account matches that email.',
          position: 'top',
        });
        return;
      }

      Toast.show({
        type: 'success',
        text1: 'OTP Sent',
        text2: `OTP is ${OTP}`,
        position: 'top',
      });

      navigation.navigate('OtpScreen', { email });
    } catch (err) {
      console.error('ForgotPassword error', err);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Something went wrong. Try again.',
        position: 'top',
      });
    }
  };

  return (
    <SafeAreaView style={authStyles.screen}>
      <View style={authStyles.container}>
        <View style={authStyles.card}>

          <Text style={authStyles.backText} onPress={() => navigation.goBack()}>
            ←
          </Text>

          <CustomHeading
            title="Forgot Password"
            subtitle="Enter your email address to receive an OTP"
            titleStyle={authStyles.title}
            subtitleStyle={authStyles.subtitle}
          />


          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required.',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email.' },
            }}
            render={({ field: { onChange, onBlur, value, ref } }) => (
              <CustomInput
                placeholder="Email address"
                value={value}
                onChangeText={text => onChange(text)}
                onBlur={onBlur}
                ref={ref}
                keyboardType="email-address"
                autoCapitalize="none"
                style={authStyles.inputForgot}
              />
            )}
          />
          {errors.email && <Text style={authStyles.errorText}>{errors.email.message}</Text>}

          <CustomButton
            title={isSubmitting ? 'Sending...' : 'Continue'}
            style={authStyles.button}
            textStyle={authStyles.buttonText}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
