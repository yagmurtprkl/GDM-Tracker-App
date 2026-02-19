import React from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { MENU_ITEMS } from '../constants/mockData';
import GridItem from '../components/GridItem';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const DashboardScreen = ({ navigation }) => {
    // Tab screens need getParent().navigate, stack screens use navigate directly
    const TAB_SCREENS = ['Formlar', 'Günlük Hedefler'];

    const handleNavigate = (screen) => {
        if (TAB_SCREENS.includes(screen)) {
            navigation.getParent()?.navigate(screen);
        } else {
            navigation.navigate(screen);
        }
    };

    const renderItem = ({ item }) => (
        <GridItem item={item} navigate={handleNavigate} />
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.greetingBox}>
                    <Text style={styles.greetingText}>Sayın Sibel KARAKOÇ,</Text>
                    <Text style={styles.subGreetingText}>uygulamaya hoş geldiniz.</Text>
                </View>
                <MaterialCommunityIcons name="face-woman" size={60} color={COLORS.secondary} style={styles.icon} />
            </View>

            <FlatList
                data={MENU_ITEMS}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.columnWrapper}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.primary,
        padding: SIZES.large,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        marginBottom: SIZES.medium,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        ...SHADOWS.medium,
        paddingTop: 50, // For notch if not using SafeAreaView properly
    },
    greetingBox: {
        flex: 1,
    },
    greetingText: {
        color: COLORS.white,
        fontSize: SIZES.large,
        fontWeight: 'bold',
    },
    subGreetingText: {
        color: '#F0F0F0',
        fontSize: SIZES.font,
        marginTop: 5,
    },
    icon: {
        marginLeft: 10,
    },
    listContainer: {
        paddingHorizontal: SIZES.base,
        paddingBottom: 20,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
});

export default DashboardScreen;
