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

type FormValues = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  const { control, handleSubmit, setError, reset, formState } = useForm<FormValues>({
    defaultValues: { email: '', password: '' },
  });

  const { errors, isSubmitting } = formState;

  const onSubmit = async (data: FormValues) => {
    try {
      const normalizedEmail = data.email.trim().toLowerCase();

      const existing = await AsyncStorage.getItem('users');
      const users = existing ? JSON.parse(existing) : [];

      const matchedUser = users.find(
        (u: any) => u.email === normalizedEmail && u.password === data.password,
      );

      if (!matchedUser) {
        setError('email', {
          type: 'manual',
          message: 'Invalid email or password',
        });
        setError('password', {
          type: 'manual',
          message: 'Invalid email or password',
        });

        Toast.show({
          type: 'error',
          text1: 'Login Failed',
          text2: 'Invalid email or password',
          position: 'top',
        });

        return;
      }

      await AsyncStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

      Toast.show({
        type: 'success',
        text1: 'Login Successful',
        text2: `Welcome Back ${matchedUser.name}`,
        position: 'top',
      });

      reset();

      navigation.navigate('HomeScreen');

    } catch (error) {
      console.error(error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Something went wrong during login.',
        position: 'top',
      });
    }
  };

  return (
    <SafeAreaView style={authStyles.screen}>
      <View style={authStyles.container}>
        <View style={authStyles.card}>
          <CustomHeading
            title="Log in"
            subtitle="Enter your email and password to securely access your account."
            titleStyle={authStyles.title}
            subtitleStyle={authStyles.subtitle}
          />

          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email.',
              },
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
                style={authStyles.input}
              />
            )}
          />
          {errors.email && (
            <Text style={authStyles.errorText}>{errors.email.message}</Text>
          )}

          <Controller
            control={control}
            name="password"
            rules={{ required: 'Password is required.' }}
            render={({ field: { onChange, onBlur, value, ref } }) => (
              <CustomInput
                placeholder="Password"
                value={value}
                onChangeText={text => onChange(text)}
                onBlur={onBlur}
                ref={ref}
                secureTextEntry
                style={authStyles.input}
              />
            )}
          />
          {errors.password && (
            <Text style={authStyles.errorText}>{errors.password.message}</Text>
          )}

          <View style={authStyles.row}>
            <View />
            <Text
              style={authStyles.linkSmall}
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              Forgot Password?
            </Text>
          </View>

          <CustomButton
            title={isSubmitting ? 'Logging in...' : 'Login'}
            style={authStyles.button}
            textStyle={authStyles.buttonText}
            onPress={handleSubmit(onSubmit)}
          />

          <View style={{ marginTop: 20 }}>
            <Text style={authStyles.bottomText}>
              Don&apos;t have an account?{' '}
              <Text
                style={authStyles.linkSmall}
                onPress={() => navigation.navigate('Register')}
              >
                Sign Up here
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
