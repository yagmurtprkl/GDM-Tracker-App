import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Modal, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { BLOOD_SUGAR_DATA } from '../constants/mockData';

const BloodSugarScreen = () => {
    const [data, setData] = useState(BLOOD_SUGAR_DATA);
    const [value, setValue] = useState('');
    const [mealType, setMealType] = useState('Sabah');
    const [status, setStatus] = useState('Açlık');
    const [modalVisible, setModalVisible] = useState(false);

    const handleAdd = () => {
        if (!value) {
            Alert.alert('Hata', 'Lütfen bir değer giriniz.');
            return;
        }

        const numericValue = parseInt(value, 10);
        const newItem = {
            id: Date.now(),
            mealType,
            status,
            date: new Date().toLocaleDateString('tr-TR'),
            time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
            value: numericValue,
            insulinDose: '', // Optional
        };

        setData([newItem, ...data]);
        setValue('');

        if (numericValue < 70) { // 60 is the threshold, but let's be safe
            setModalVisible(true);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardDate}>{item.date} {item.time}</Text>
                <TouchableOpacity onPress={() => { /* Delete logic would go here */ }}>
                    <MaterialCommunityIcons name="trash-can-outline" size={20} color={COLORS.error} />
                </TouchableOpacity>
            </View>
            <View style={styles.cardBody}>
                <View>
                    <Text style={styles.cardLabel}>Öğün: <Text style={styles.cardValue}>{item.mealType}</Text></Text>
                    <Text style={styles.cardLabel}>Durum: <Text style={styles.cardValue}>{item.status}</Text></Text>
                </View>
                <View style={styles.valueContainer}>
                    <Text style={styles.bloodValue}>{item.value}</Text>
                    <Text style={styles.unit}>mg/dL</Text>
                </View>
            </View>
            {item.value < 70 && (
                <View style={styles.warningTag}>
                    <MaterialCommunityIcons name="alert-circle" size={16} color={COLORS.white} />
                    <Text style={styles.warningText}>Düşük Şeker</Text>
                </View>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Input Section */}
            <View style={styles.inputSection}>
                <Text style={styles.sectionTitle}>Yeni Kayıt Ekle</Text>

                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.chip, mealType === 'Sabah' && styles.chipActive]}
                        onPress={() => setMealType('Sabah')}>
                        <Text style={[styles.chipText, mealType === 'Sabah' && styles.chipTextActive]}>Sabah</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.chip, mealType === 'Öğle' && styles.chipActive]}
                        onPress={() => setMealType('Öğle')}>
                        <Text style={[styles.chipText, mealType === 'Öğle' && styles.chipTextActive]}>Öğle</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.chip, mealType === 'Akşam' && styles.chipActive]}
                        onPress={() => setMealType('Akşam')}>
                        <Text style={[styles.chipText, mealType === 'Akşam' && styles.chipTextActive]}>Akşam</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    <TouchableOpacity
                        style={[styles.chip, status === 'Açlık' && styles.chipActive]}
                        onPress={() => setStatus('Açlık')}>
                        <Text style={[styles.chipText, status === 'Açlık' && styles.chipTextActive]}>Açlık</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.chip, status === 'Tokluk' && styles.chipActive]}
                        onPress={() => setStatus('Tokluk')}>
                        <Text style={[styles.chipText, status === 'Tokluk' && styles.chipTextActive]}>Tokluk</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Değer (mg/dL)"
                        keyboardType="numeric"
                        value={value}
                        onChangeText={setValue}
                        placeholderTextColor={COLORS.textLight}
                    />
                    <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                        <Text style={styles.addButtonText}>Ekle</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* List Section */}
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={<Text style={styles.emptyText}>Henüz kayıt yok.</Text>}
            />

            {/* Warning Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <MaterialCommunityIcons name="alert-decagram" size={50} color={COLORS.error} />
                        <Text style={styles.modalTitle}>UYARI</Text>
                        <Text style={styles.modalText}>
                            Lütfen 4-5 kesme şeker veya 150-200 ml meyve suyu alınız. Ardından ek bir ara öğün alınız.
                            15 dakika sonra kan şekerinize bakınız. Normal sınırlara dönene kadar tekrarlayınız ve diyabet eğitimcinizden danışmanlık alınız.
                        </Text>
                        <TouchableOpacity
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={styles.textStyle}>Tamam, anlaşıldı</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    inputSection: {
        padding: SIZES.large,
        backgroundColor: COLORS.white,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        ...SHADOWS.medium,
        zIndex: 1,
    },
    sectionTitle: {
        fontSize: SIZES.large,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: SIZES.medium,
    },
    row: {
        flexDirection: 'row',
        marginBottom: SIZES.small,
    },
    chip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: '#F0F0F0',
        marginRight: 8,
    },
    chipActive: {
        backgroundColor: COLORS.primary,
    },
    chipText: {
        color: COLORS.textLight,
    },
    chipTextActive: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
    inputRow: {
        flexDirection: 'row',
        marginTop: SIZES.small,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        height: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: SIZES.radius,
        paddingHorizontal: SIZES.medium,
        marginRight: SIZES.small,
        backgroundColor: '#FAFAFA',
    },
    addButton: {
        backgroundColor: COLORS.secondary,
        height: 50,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: SIZES.radius,
    },
    addButtonText: {
        color: COLORS.text,
        fontWeight: 'bold',
    },
    listContainer: {
        padding: SIZES.medium,
        paddingTop: SIZES.medium,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.medium,
        marginBottom: SIZES.medium,
        ...SHADOWS.light,
        borderLeftWidth: 5,
        borderLeftColor: COLORS.primary,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SIZES.small,
    },
    cardDate: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    },
    cardBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardLabel: {
        fontSize: SIZES.font,
        color: COLORS.textLight,
    },
    cardValue: {
        fontWeight: 'bold',
        color: COLORS.text,
    },
    valueContainer: {
        alignItems: 'flex-end',
    },
    bloodValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    unit: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    },
    warningTag: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        backgroundColor: COLORS.error,
        padding: 4,
        borderRadius: 4,
        alignSelf: 'flex-start'
    },
    warningText: {
        color: COLORS.white,
        fontSize: 12,
        marginLeft: 4,
        fontWeight: 'bold'
    },
    // Modal Styles
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 10,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 16,
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
        marginTop: 10,
        width: 200,
    },
    buttonClose: {
        backgroundColor: COLORS.error,
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    emptyText: {
        textAlign: 'center',
        color: COLORS.textLight,
        marginTop: 20
    }
});

export default BloodSugarScreen;
