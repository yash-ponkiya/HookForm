import { StyleSheet } from 'react-native';

const authStyles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#E9EDF2',
    },

    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        elevation: 4,
    },

    backText: {
        fontSize: 20,
        marginBottom: 8,
        
    },

    title: {
        fontSize: 26,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 13,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
    },

    input: {
        backgroundColor: '#F7F8FA',
        borderRadius: 25,
        paddingHorizontal: 16,
        marginBottom: 10,
        fontSize: 14,
        textAlignVertical: 'center'
    },

    inputForgot: {
        backgroundColor: '#F7F8FA',
        borderRadius: 25,
        paddingHorizontal: 16,
        marginBottom: 10,
        fontSize: 14,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },

    button: {
        backgroundColor: '#2EB872',
        paddingVertical: 14,
        borderRadius: 24,
        alignItems: 'center',
        marginTop: 15,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 16,
    },

    linkSmall: {
        color: '#2EB872',
        fontSize: 13,
    },

    bottomText: {
        textAlign: 'center',
        fontSize: 13,
        color: '#444',
    },

    errorText: {
        color: 'red',
        fontSize: 12,
        marginBottom: 0,
        marginTop: -6,
        marginLeft: 4
    },

});

export default authStyles;
