import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './Screens/LoginScreen';
import RegisterScreen from './Screens/RegisterScreen';
import ForgotPasswordScreen from './Screens/ForgotPasswordScreen';
import OtpScreen from './Screens/OtpScreen';
import ResetPasswordScreen from './Screens/ResetPasswordScreen';
import HomeScreen from './Screens/HomeScreen';

import Toast from 'react-native-toast-message';

export default function App() {
  const [initialRoute, setInitialRoute] = useState<'Login' | 'HomeScreen' | null>(null);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const raw = await AsyncStorage.getItem('loggedInUser');
        if (raw) {
          setInitialRoute('HomeScreen');
        } else {
          setInitialRoute('Login');
        }
      } catch (err) {
        setInitialRoute('Login');
      }
    };

    checkLogin();
  }, []);
  useEffect(()=>{
    return()=>{
      // reset
    }
  },[])

  if (initialRoute === null) {
    return (
      <>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" />
        </View>
      </>
    );
  }

const RootStack = createNativeStackNavigator({
    initialRouteName: initialRoute,
    screens: {
      Login: {
        screen: LoginScreen,
        options: { headerShown: false },
      },
      Register: {
        screen: RegisterScreen,
        options: { headerShown: false },
      },
      ForgotPassword: {
        screen: ForgotPasswordScreen,
        options: { headerShown: false },
      },
      OtpScreen: {
        screen: OtpScreen,
        options: { headerShown: false },
      },
      ResetPasswordScreen: {
        screen: ResetPasswordScreen,
        options: { headerShown: false },
      },
      HomeScreen: {
        screen: HomeScreen,
        options: { headerShown: false },
      },
    },
  });

  const Navigation = createStaticNavigation(RootStack);

  return (
    <>
      <Navigation />
      <Toast />
    </>
  );
}
