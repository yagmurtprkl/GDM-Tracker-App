import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PlaceholderScreen = ({ route }) => {
    const { title } = route.params || { title: 'Yapım Aşamasında' };

    return (
        <View style={styles.container}>
            <MaterialCommunityIcons name="tools" size={80} color={COLORS.textLight} />
            <Text style={styles.text}>{title}</Text>
            <Text style={styles.subtext}>Bu özellik yakında eklenecektir.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.large,
    },
    text: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginTop: SIZES.medium,
        textAlign: 'center',
    },
    subtext: {
        fontSize: SIZES.medium,
        color: COLORS.textLight,
        marginTop: SIZES.base,
        textAlign: 'center',
    },
});

export default PlaceholderScreen;
