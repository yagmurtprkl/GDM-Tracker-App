import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const GridItem = ({ item, navigate }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => navigate(item.screen)}
            activeOpacity={0.8}
        >
            <View style={[styles.iconContainer, { backgroundColor: item.color || COLORS.primary }]}>
                <MaterialCommunityIcons name={item.iconName || 'help'} size={32} color={COLORS.white} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: SIZES.base,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SIZES.medium,
        height: 120, // Approx square
        ...SHADOWS.medium,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30, // Circle
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SIZES.base,
    },
    title: {
        fontSize: SIZES.font,
        fontWeight: '600',
        color: COLORS.text,
        textAlign: 'center',
    },
});

export default GridItem;
