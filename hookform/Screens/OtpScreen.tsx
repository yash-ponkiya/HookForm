import * as React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { useForm, Controller } from 'react-hook-form';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import CustomHeading from '../components/CustomHeading';
import authStyles from '../styles/authStyles';

type RouteParams = { email: string };
type FormValues = { otp: string };

const OTP = '123456';

export default function OtpScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute();
    const { email } = (route.params || {}) as RouteParams;

    const { control, handleSubmit, formState } = useForm<FormValues>({
        defaultValues: { otp: '' },
    });

    const { errors, isSubmitting } = formState;

    const onSubmit = (data: FormValues) => {
        const code = data.otp.trim();
        if (code === OTP) {
            Toast.show({
                type: 'success',
                text1: 'OTP verified',
                text2: 'You can now reset your password.',
                position: 'top',
            });
            navigation.navigate('ResetPasswordScreen', { email });
            return;
        }

        Toast.show({
            type: 'error',
            text1: 'Invalid OTP',
            text2: 'Please enter the correct 6-digit code.',
            position: 'top',
        });
    };

    return (
        <SafeAreaView style={authStyles.screen}>
            <View style={authStyles.container}>
                <View style={authStyles.card}>
        
                    <Text style={authStyles.backText} onPress={() => navigation.goBack()}>
                        ←
                    </Text>

                    <CustomHeading
                        title="Enter OTP"
                        subtitle="Enter OTP Which Send in Email"
                        titleStyle={authStyles.title}
                        subtitleStyle={authStyles.subtitle}
                    />
            

                    <Controller
                        control={control}
                        name="otp"
                        rules={{
                            required: 'OTP is required.',
                            minLength: { value: 6, message: 'OTP must be 6 digits.' },
                            maxLength: { value: 6, message: 'OTP must be 6 digits.' },
                        }}
                        render={({ field: { onChange, onBlur, value, ref } }) => (
                            <CustomInput
                                placeholder="Enter OTP"
                                value={value}
                                onChangeText={text => onChange(text)}
                                onBlur={onBlur}
                                ref={ref}
                                keyboardType="numeric"
                                autoCapitalize="none"
                                style={authStyles.inputForgot}
                            />
                        )}
                    />
                    {errors.otp && <Text style={authStyles.errorText}>{errors.otp.message}</Text>}

                    <CustomButton
                        title={isSubmitting ? 'Verifying...' : 'Verify OTP'}
                        style={authStyles.button}
                        textStyle={authStyles.buttonText}
                        onPress={handleSubmit(onSubmit)}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}
