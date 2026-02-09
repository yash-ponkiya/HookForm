import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

import CustomButton from '../components/CustomButton';

const HomeScreen: React.FC = () => {
    const navigation = useNavigation<any>();
    const [name, setName] = useState<string | null>(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const raw = await AsyncStorage.getItem('loggedInUser');

                if (raw) {
                    const user = JSON.parse(raw);
                    setName(user?.name ?? null);
                } else {
                    navigation.navigate('Login');
                }
            } catch (err) {
                console.error('Error reading loggedInUser:', err);
            }
        };

        loadUser();
    }, [navigation]);

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('loggedInUser');

            Toast.show({
                type: 'success',
                text1: 'Logged out',
                text2:`Log Out Successfull ${name}`,
                position: 'top',
            });

            navigation.navigate('Login');
        } catch (err) {
            console.error('Logout error:', err);

            Toast.show({
                type: 'error',
                text1: 'Logout failed',
                position: 'top',
            });
        }
    };

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.container}>
                <Text style={styles.title}>Welcome{name ? `, ${name}` : ''}!</Text>

                <CustomButton
                    title="Logout"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                    textStyle={styles.logoutText}
                />
            </View>
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#fff'
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 24
    },
    logoutButton: {
        paddingVertical: 12,
        width: '80%',
        backgroundColor: 'green',
        borderRadius: 25
    },
    logoutText: {
        fontSize: 16,
        textAlign: 'center',
        color: 'white'
    },
});
