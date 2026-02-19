import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

const Card = ({ children, style, onPress }) => {
    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container style={[styles.card, style]} onPress={onPress} activeOpacity={0.8}>
            {children}
        </Container>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.medium,
        marginVertical: SIZES.base,
        ...SHADOWS.light,
        // Add a subtle border or something if needed, but shadow is enough for "Pinterest" style
    },
});

export default Card;
