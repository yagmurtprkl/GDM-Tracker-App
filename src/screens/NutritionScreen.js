import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

const NutritionScreen = () => {
    const [week, setWeek] = useState(null);
    const [meal, setMeal] = useState(null);
    const [totalCalories, setTotalCalories] = useState(0);

    const handleCalculate = () => {
        if (!week || !meal) {
            Alert.alert('Dikkat', 'Lütfen tüm seçimleri yapınız.');
            return;
        }
        // Mock calculation
        const randomCal = Math.floor(Math.random() * 500) + 300;
        setTotalCalories(randomCal);
    };

    const SelectionButton = ({ title, value, onPress }) => (
        <TouchableOpacity style={styles.selectButton} onPress={onPress}>
            <Text style={styles.selectText}>{value || title}</Text>
            <MaterialCommunityIcons name="chevron-down" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.formCard}>
                <Text style={styles.title}>Beslenme Değerlendirme</Text>

                <Text style={styles.label}>Gebelik Haftası</Text>
                <SelectionButton
                    title="Hafta Seçiniz"
                    value={week ? `${week}. Hafta` : null}
                    onPress={() => setWeek(24)} // Mock selection
                />

                <Text style={styles.label}>Öğün Seçimi</Text>
                <View style={styles.mealOptions}>
                    {['Sabah', 'Öğle', 'Akşam', 'Ara Öğün'].map((m) => (
                        <TouchableOpacity
                            key={m}
                            style={[styles.mealChip, meal === m && styles.mealChipActive]}
                            onPress={() => setMeal(m)}
                        >
                            <Text style={[styles.mealText, meal === m && styles.mealTextActive]}>{m}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.actionButton} onPress={handleCalculate}>
                    <Text style={styles.actionText}>Besin Seçimine Git</Text>
                    <MaterialCommunityIcons name="arrow-right" size={24} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            {totalCalories > 0 && (
                <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>Besinlerden Alınan Toplam Kalori</Text>
                    <Text style={styles.resultValue}>{totalCalories} kcal</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SIZES.large,
    },
    formCard: {
        backgroundColor: COLORS.white,
        padding: SIZES.large,
        borderRadius: SIZES.radius,
        ...SHADOWS.medium,
    },
    title: {
        fontSize: SIZES.extraLarge,
        fontWeight: 'bold',
        marginBottom: SIZES.large,
        color: COLORS.primary,
        textAlign: 'center',
    },
    label: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        marginBottom: SIZES.small,
        color: COLORS.text,
    },
    selectButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FAFAFA',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.large,
    },
    selectText: {
        fontSize: SIZES.font,
        color: COLORS.text,
    },
    mealOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: SIZES.large,
    },
    mealChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 20,
        marginRight: 10,
        marginBottom: 10,
    },
    mealChipActive: {
        backgroundColor: COLORS.secondary,
    },
    mealText: {
        color: COLORS.text,
    },
    mealTextActive: {
        fontWeight: 'bold',
        color: COLORS.text,
    },
    actionButton: {
        flexDirection: 'row',
        backgroundColor: COLORS.primary,
        padding: SIZES.medium,
        borderRadius: SIZES.radius,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.light,
    },
    actionText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: SIZES.medium,
        marginRight: SIZES.small,
    },
    resultCard: {
        marginTop: SIZES.large,
        backgroundColor: COLORS.success,
        padding: SIZES.large,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    resultLabel: {
        color: COLORS.white,
        fontSize: SIZES.medium,
        marginBottom: SIZES.small,
    },
    resultValue: {
        color: COLORS.white,
        fontSize: 32,
        fontWeight: 'bold',
    },
});

export default NutritionScreen;
