import * as React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { useForm, Controller } from 'react-hook-form';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import CustomHeading from '../components/CustomHeading';
import authStyles from '../styles/authStyles';

type RouteParams = { email: string };

type FormValues = { password: string; confirmPassword: string };

export default function ResetPasswordScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute();
    const { email } = (route.params || {}) as RouteParams;

    const { control, handleSubmit, watch, formState } = useForm<FormValues>({
        defaultValues: { password: '', confirmPassword: '' },
    });

    const { errors, isSubmitting } = formState;
    const passwordValue = watch('password');

    const onSubmit = async (data: FormValues) => {
        try {
            if (data.password !== data.confirmPassword) {
                Toast.show({
                    type: 'error',
                    text1: 'Passwords do not match',
                    text2: 'Please make sure both fields are the same.',
                    position: 'top',
                });
                return;
            }

            const normalizedEmail = email.trim().toLowerCase();
            const raw = await AsyncStorage.getItem('users');
            const users = raw ? JSON.parse(raw) : [];

            const idx = users.findIndex((u: any) => u.email === normalizedEmail);
            if (idx === -1) {
                Toast.show({
                    type: 'error',
                    text1: 'Update failed',
                    text2: 'User not found.',
                    position: 'top',
                });
                return;
            }

            users[idx] = { ...users[idx], password: data.password };
            await AsyncStorage.setItem('users', JSON.stringify(users));

            Toast.show({
                type: 'success',
                text1: 'Password updated',
                text2: 'Password Updated Succesfully',
                position: 'top',
            });

            navigation.navigate('Login');
        } catch (err) {
            console.error('ResetPassword error', err);
            Toast.show({
                type: 'error',
                text1: 'Error in Reset Password',
                text2: 'Failed to update password',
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
                        title="Reset Password"
                        subtitle="Set a new password for Your Account"
                        titleStyle={authStyles.title}
                        subtitleStyle={authStyles.subtitle}
                    />
                    <Text style={{marginTop:-15,
                        marginLeft:7,
                        marginBottom:5,
                        color:'#666',
                        textAlign:'center'
                    }}>Your Email is: {email}</Text>

                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: 'Password is required.',
                            minLength: { value: 6, message: 'Minimum length is 6 characters.' },
                        }}
                        render={({ field: { onChange, onBlur, value, ref } }) => (
                            <CustomInput
                                placeholder="New password"
                                secureTextEntry
                                value={value}
                                onChangeText={text => onChange(text)}
                                onBlur={onBlur}
                                ref={ref}
                                autoCapitalize="none"
                                style={authStyles.inputForgot}
                            />
                        )}
                    />
                    {errors.password && <Text style={authStyles.errorText}>{errors.password.message}</Text>}

                    <Controller
                        control={control}
                        name="confirmPassword"
                        rules={{
                            required: 'Please confirm your password.',
                            validate: val => val === passwordValue || 'Passwords do not match.',
                        }}
                        render={({ field: { onChange, onBlur, value, ref } }) => (
                            <CustomInput
                                placeholder="Confirm password"
                                secureTextEntry
                                value={value}
                                onChangeText={text => onChange(text)}
                                onBlur={onBlur}
                                ref={ref}
                                autoCapitalize="none"
                                style={authStyles.inputForgot}
                            />
                        )}
                    />
                    {errors.confirmPassword && (
                        <Text style={authStyles.errorText}>{errors.confirmPassword.message}</Text>
                    )}

                    <CustomButton
                        title="Save Password"
                        style={authStyles.button}
                        textStyle={authStyles.buttonText}
                        onPress={handleSubmit(onSubmit)}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}
