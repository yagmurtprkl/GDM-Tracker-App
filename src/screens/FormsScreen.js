import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';
import { FORM_ITEMS } from '../constants/mockData';

const FormItem = ({ item, navigate }) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigate(item.screen)}
            activeOpacity={0.8}
        >
            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons name={item.iconName} size={40} color={COLORS.white} />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>Veri girişi için dokunun</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
    );
};

const FormsScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <FlatList
                data={FORM_ITEMS}
                renderItem={({ item }) => <FormItem item={item} navigate={navigation.navigate} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: SIZES.large,
    },
    listContainer: {
        paddingHorizontal: SIZES.large,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.medium,
        marginBottom: SIZES.medium,
        ...SHADOWS.medium,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SIZES.medium,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: SIZES.medium,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    subtitle: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
        marginTop: 2,
    },
});

export default FormsScreen;
