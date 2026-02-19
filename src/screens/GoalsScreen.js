import React from 'react';
import { View, Text, StyleSheet, FlatList, ProgressBarAndroid, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { GOALS_DATA } from '../constants/mockData';

const GoalsScreen = () => {

    // Mock progress calculation
    const getProgress = (current, target) => {
        // Very basic mock
        return Math.min(1, current / 2000);
    }

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardTarget}>Hedef: {item.target}</Text>
            </View>
            <View style={styles.valueRow}>
                <Text style={styles.currentValue}>{item.current}</Text>
                <MaterialCommunityIcons name="check-circle" size={24} color={COLORS.success} />
            </View>
            {/* ProgressBar would be here if cross-platform, using View for now */}
            <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '70%', backgroundColor: item.color || COLORS.primary }]} />
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Günlük Hedefler</Text>
            <FlatList
                data={GOALS_DATA}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SIZES.medium,
    },
    header: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SIZES.large,
        marginTop: SIZES.medium,
        textAlign: 'center'
    },
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.medium,
        marginBottom: SIZES.medium,
        ...SHADOWS.medium,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SIZES.small,
    },
    cardTitle: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    cardTarget: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    },
    valueRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.small
    },
    currentValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    progressBarBg: {
        height: 10,
        backgroundColor: '#eee',
        borderRadius: 5,
        overflow: 'hidden'
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 5
    }
});

export default GoalsScreen;
