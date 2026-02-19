import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

const NOTIFICATIONS = [
    {
        id: '1',
        type: 'warning',
        icon: 'alert-circle',
        iconColor: '#EF476F',
        bgColor: '#FFF0F3',
        title: 'Kan Şekeri Yüksek!',
        body: 'Bugün öğle ölçümünüzde 155 mg/dL değeri tespit edildi. Lütfen diyetisyeninizle görüşün.',
        time: '10:35',
        date: 'Bugün',
        unread: true,
    },
    {
        id: '2',
        type: 'reminder',
        icon: 'bell-ring',
        iconColor: '#FFD166',
        bgColor: '#FFFBEE',
        title: 'Öğün Hatırlatması',
        body: 'Öğle yemeği zamanınız geldi. Kan şekerinizi ölçmeyi ve yemeğinizi kaydetmeyi unutmayın.',
        time: '12:00',
        date: 'Bugün',
        unread: true,
    },
    {
        id: '3',
        type: 'success',
        icon: 'check-circle',
        iconColor: '#06D6A0',
        bgColor: '#F0FDF9',
        title: 'Hedef Başarıldı! 🎉',
        body: 'Bu hafta 5 gün düzenli egzersiz yaptınız. Harika bir gelişme!',
        time: '09:00',
        date: 'Dün',
        unread: false,
    },
    {
        id: '4',
        type: 'info',
        icon: 'information',
        iconColor: '#4D96FF',
        bgColor: '#F0F5FF',
        title: 'Randevu Hatırlatması',
        body: 'Yarın saat 14:00\'te diyabet kliniği randevunuz var. Kan şekeri kayıtlarınızı hazırlayın.',
        time: '18:00',
        date: 'Dün',
        unread: false,
    },
    {
        id: '5',
        type: 'reminder',
        icon: 'pill',
        iconColor: '#9B5DE5',
        bgColor: '#F8F0FF',
        title: 'İnsülin Hatırlatması',
        body: 'Akşam insülin dozunuzu almayı unutmayın. Doktorunuzun önerdiği saate dikkat edin.',
        time: '21:00',
        date: '18 Şubat',
        unread: false,
    },
    {
        id: '6',
        type: 'info',
        icon: 'file-document-outline',
        iconColor: '#06D6A0',
        bgColor: '#F0FDF9',
        title: 'Haftalık Rapor Hazır',
        body: 'Geçen haftaya ait kan şekeri izlem raporunuz hazırlandı. İncelemek için tıklayın.',
        time: '08:00',
        date: '17 Şubat',
        unread: false,
    },
];

const NotificationItem = ({ item, onRead }) => (
    <TouchableOpacity
        style={[styles.card, item.unread && styles.cardUnread]}
        onPress={() => onRead(item.id)}
        activeOpacity={0.8}
    >
        <View style={[styles.iconContainer, { backgroundColor: item.bgColor }]}>
            <MaterialCommunityIcons name={item.icon} size={26} color={item.iconColor} />
        </View>
        <View style={styles.content}>
            <View style={styles.titleRow}>
                <Text style={styles.title}>{item.title}</Text>
                {item.unread && <View style={styles.unreadDot} />}
            </View>
            <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
            <Text style={styles.time}>{item.date} · {item.time}</Text>
        </View>
    </TouchableOpacity>
);

const NotificationsScreen = () => {
    const [notifications, setNotifications] = useState(NOTIFICATIONS);

    const markRead = (id) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, unread: false } : n)
        );
    };

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    };

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <View style={styles.container}>
            <FlatList
                data={notifications}
                renderItem={({ item }) => <NotificationItem item={item} onRead={markRead} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <Text style={styles.headerTitle}>Bildirimler</Text>
                            {unreadCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{unreadCount} yeni</Text>
                                </View>
                            )}
                        </View>
                        {unreadCount > 0 && (
                            <TouchableOpacity onPress={markAllRead}>
                                <Text style={styles.markAll}>Tümünü Okundu İşaretle</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <MaterialCommunityIcons name="bell-off-outline" size={60} color={COLORS.textLight} />
                        <Text style={styles.emptyText}>Bildirim bulunmuyor</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    list: { paddingBottom: 20 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        marginBottom: 8,
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
    badge: {
        backgroundColor: COLORS.error,
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 2,
        marginLeft: 10,
    },
    badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
    markAll: { fontSize: 12, color: COLORS.accent, fontWeight: '600' },
    card: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        marginHorizontal: 16,
        marginBottom: 10,
        borderRadius: SIZES.radius,
        padding: 14,
        ...SHADOWS.light,
    },
    cardUnread: {
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    iconContainer: {
        width: 48, height: 48, borderRadius: 14,
        alignItems: 'center', justifyContent: 'center',
        marginRight: 12,
    },
    content: { flex: 1 },
    titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    title: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, flex: 1 },
    unreadDot: {
        width: 8, height: 8, borderRadius: 4,
        backgroundColor: COLORS.primary, marginLeft: 6,
    },
    body: { fontSize: 13, color: COLORS.textLight, lineHeight: 19 },
    time: { fontSize: 11, color: '#aaa', marginTop: 6 },
    empty: { alignItems: 'center', marginTop: 60 },
    emptyText: { fontSize: 16, color: COLORS.textLight, marginTop: 12 },
});

export default NotificationsScreen;
