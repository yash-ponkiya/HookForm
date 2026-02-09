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
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterScreen() {
  const navigation = useNavigation<any>();

  const { control, handleSubmit, watch, setError, reset, formState } = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { errors, isSubmitting } = formState;
  const passwordValue = watch('password');

  const onSubmit = async (data: FormValues) => {
    try {
      if (data.password !== data.confirmPassword) {
        setError('confirmPassword', { type: 'manual', message: 'Passwords do not match.' });
        return;
      }

      const normalizedEmail = data.email.trim().toLowerCase();

      const existing = await AsyncStorage.getItem('users');
      const users = existing ? JSON.parse(existing) : [];

      const emailExists = users.some((u: any) => u.email === normalizedEmail);
      if (emailExists) {
        setError('email', { type: 'manual', message: 'This email is already registered.' });

        Toast.show({
          type: 'error',
          text1: 'Email Already Exists',
          text2: 'Try using a different email.',
          position: 'top',
        });
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        name: data.name.trim(),
        email: normalizedEmail,
        password: data.password,
      };

      users.push(newUser);
      await AsyncStorage.setItem('users', JSON.stringify(users));

      Toast.show({
        type: 'success',
        text1: 'Account Created',
        text2: 'Your account has been created successfully!',
        position: 'top',
      });

      reset();

      navigation.navigate('Login');
    } catch (error) {
      console.error(error);
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2: 'Something went wrong while saving your data.',
        position: 'top',
      });
    }
  };

  return (
    <SafeAreaView style={authStyles.screen}>
      <View style={authStyles.container}>
        <View style={authStyles.card}>
          <CustomHeading
            title="Create Account"
            subtitle="Create a new account to get started and enjoy access to our features."
            titleStyle={authStyles.title}
            subtitleStyle={authStyles.subtitle}
          />

          <Controller
            control={control}
            name="name"
            rules={{
              required: 'Name is required.',
              minLength: { value: 4, message: 'Name must be more than 3 characters.' },
            }}
            render={({ field: { onChange, onBlur, value, ref } }) => (
              <CustomInput
                placeholder="Name"
                value={value}
                onChangeText={text => onChange(text)}
                onBlur={onBlur}
                ref={ref}
                style={authStyles.input}
              />
            )}
          />
          {errors.name && <Text style={authStyles.errorText}>{errors.name.message}</Text>}

          <Controller
            control={control}
            name="email"
            rules={{
              required: 'Email is required.',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' },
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
          {errors.email && <Text style={authStyles.errorText}>{errors.email.message}</Text>}

          <Controller
            control={control}
            name="password"
            rules={{
              required: 'Password is required.',
              minLength: { value: 6, message: 'Password must be at least 6 characters.' },
            }}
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
          {errors.password && <Text style={authStyles.errorText}>{errors.password.message}</Text>}

          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: 'Confirm Password is required.',
              validate: value =>
                value === passwordValue || 'Password and Confirm Password must match.',
            }}
            render={({ field: { onChange, onBlur, value, ref } }) => (
              <CustomInput
                placeholder="Confirm Password"
                value={value}
                onChangeText={text => onChange(text)}
                onBlur={onBlur}
                ref={ref}
                secureTextEntry
                style={authStyles.input}
              />
            )}
          />
          {errors.confirmPassword && (
            <Text style={authStyles.errorText}>{errors.confirmPassword.message}</Text>
          )}

          <CustomButton
            title={isSubmitting ? 'Creating...' : 'Create Account'}
            style={authStyles.button}
            textStyle={authStyles.buttonText}
            onPress={handleSubmit(onSubmit)}
          />

          <View style={{ marginTop: 20 }}>
            <Text style={authStyles.bottomText}>
              Already have an account?{' '}
              <Text
                style={authStyles.linkSmall}
                onPress={() => {
                  navigation.navigate('Login');
                }}>
                Sign In here
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
