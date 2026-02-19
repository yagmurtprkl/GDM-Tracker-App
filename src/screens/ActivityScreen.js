import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { ACTIVITY_DATA } from '../constants/mockData';

const ActivityScreen = () => {
    const [activities, setActivities] = useState(ACTIVITY_DATA);
    const [type, setType] = useState('');
    const [duration, setDuration] = useState('');

    const handleAdd = () => {
        if (!type || !duration) return;

        const newActivity = {
            id: Date.now(),
            type: type,
            duration: parseInt(duration),
            status: 'Yapıldı',
            date: new Date().toLocaleString('tr-TR'),
        };

        setActivities([newActivity, ...activities]);
        setType('');
        setDuration('');
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="run" size={24} color={COLORS.white} />
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.typeText}>{item.type}</Text>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <View style={styles.statusContainer}>
                <Text style={styles.durationText}>{item.duration} dk</Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.status}</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <Text style={styles.headerTitle}>Yeni Aktivite Ekle</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Aktivite Türü (örn. Yürüyüş)"
                    value={type}
                    onChangeText={setType}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Süre (dk)"
                    keyboardType="numeric"
                    value={duration}
                    onChangeText={setDuration}
                />
                <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                    <Text style={styles.addButtonText}>Kaydet</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={activities}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={<Text style={styles.listHeader}>Aktivite Geçmişi</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    inputContainer: {
        padding: SIZES.large,
        backgroundColor: COLORS.white,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        ...SHADOWS.medium,
        marginBottom: SIZES.medium,
    },
    headerTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SIZES.medium,
    },
    input: {
        backgroundColor: '#F9F9F9',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.small,
        borderWidth: 1,
        borderColor: '#eee',
    },
    addButton: {
        backgroundColor: COLORS.secondary,
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        marginTop: SIZES.small,
    },
    addButtonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: SIZES.medium,
    },
    listContainer: {
        paddingHorizontal: SIZES.medium,
        paddingBottom: 20,
    },
    listHeader: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: SIZES.medium,
        marginLeft: SIZES.small,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.medium,
        marginBottom: SIZES.small,
        ...SHADOWS.light,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.accent,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SIZES.medium,
    },
    infoContainer: {
        flex: 1,
    },
    typeText: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    dateText: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    },
    statusContainer: {
        alignItems: 'flex-end',
    },
    durationText: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    badge: {
        backgroundColor: '#E0F8E0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        marginTop: 4,
    },
    badgeText: {
        color: 'green',
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default ActivityScreen;
