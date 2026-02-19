import React, { useState } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity, Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

const EDUCATION_DATA = [
    {
        id: '1',
        category: 'Temel Bilgiler',
        title: 'Gestasyonel Diyabet Nedir?',
        description: 'Gebelik sürecinde oluşan diyabetin nedenleri, risk faktörleri ve önemi hakkında kapsamlı bilgi.',
        duration: '5 dk okuma',
        icon: 'information-outline',
        color: '#4D96FF',
        content: 'Gestasyonel diyabet, gebelik sırasında ortaya çıkan ve genellikle doğumdan sonra kaybolan bir tür diyabettir. Gebelikte plasenta hormonları insülinin etkisini azaltabilir, bu da kan şekerinin yükselmesine neden olabilir.',
    },
    {
        id: '2',
        category: 'Beslenme',
        title: 'Sağlıklı Beslenme Rehberi',
        description: 'GDM\'de hangi besinlerin tüketilmesi gerektiği, glisemik indeks ve porsiyon kontrolü.',
        duration: '8 dk okuma',
        icon: 'food-apple-outline',
        color: '#06D6A0',
        content: 'GDM\'de düzenli ve dengeli beslenmek çok önemlidir. Kompleks karbonhidratları tercih edin, şekerli içeceklerden kaçının, protein ağırlıklı beslenin ve öğün atlamayın. Her ana öğünde tabağınızın yarısının sebze, çeyreğinin protein, çeyreğinin ise tahıldan oluşmasına dikkat edin.',
    },
    {
        id: '3',
        category: 'Egzersiz',
        title: 'Güvenli Egzersiz Programı',
        description: 'Gebelikte güvenle yapılabilecek aktiviteler: yürüyüş, yüzme, yoga ve daha fazlası.',
        duration: '6 dk okuma',
        icon: 'human-handsup',
        color: '#FFD166',
        content: 'Günde 30 dakika orta yoğunlukta egzersiz kan şekerini düzenlemeye yardımcı olur. Yürüyüş, yüzme ve gebelik yogası önerilen aktivitelerdir. Egzersiz öncesi ve sonrası kan şekerinizi ölçmeyi unutmayın.',
    },
    {
        id: '4',
        category: 'İnsülin',
        title: 'İnsülin Kullanımı Hakkında',
        description: 'İnsülin tedavisine başlama kriterleri, uygulama yöntemleri ve dikkat edilecekler.',
        duration: '7 dk okuma',
        icon: 'needle',
        color: '#EF476F',
        content: 'Diyet ve egzersiz yeterli olmadığında doktorunuz insülin tedavisini başlatabilir. İnsülini düzenli saatlerde, doktorunuzun önerdiği dozda enjekte edin. İğne bölgesini her seferinde değiştirin.',
    },
    {
        id: '5',
        category: 'İzlem',
        title: 'Kan Şekeri Takibi Nasıl Yapılır?',
        description: 'Doğru ölçüm teknikleri, hedef değerler ve sonuçların yorumlanması.',
        duration: '4 dk okuma',
        icon: 'chart-line',
        color: '#FF6F61',
        content: 'Kan şekerinizi günde en az 4 kez ölçün: sabah aç karnına, her ana öğünden 1 saat sonra. Hedef değerler: Açlık < 95 mg/dL, 1. saat tokluk < 140 mg/dL, 2. saat tokluk < 120 mg/dL.',
    },
    {
        id: '6',
        category: 'Doğum Sonrası',
        title: 'Doğum Sonrası Takip',
        description: 'Bebeğin doğumundan sonra annenin ve bebeğin izlenme süreci.',
        duration: '5 dk okuma',
        icon: 'baby-carriage',
        color: '#9B5DE5',
        content: 'Doğumdan sonra 6-12. haftalarda glikoz testi yaptırın. Emzirme kan şekerini düzenlemeye yardımcı olabilir. Sağlıklı yaşam tarzı sürdürerek tip 2 diyabet riskini azaltabilirsiniz.',
    },
];

const EducationCard = ({ item, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.85}>
        <View style={[styles.iconBox, { backgroundColor: item.color }]}>
            <MaterialCommunityIcons name={item.icon} size={28} color="#fff" />
        </View>
        <View style={styles.cardContent}>
            <Text style={[styles.category, { color: item.color }]}>{item.category}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
            <View style={styles.footer}>
                <MaterialCommunityIcons name="clock-outline" size={13} color={COLORS.textLight} />
                <Text style={styles.duration}>{item.duration}</Text>
            </View>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textLight} />
    </TouchableOpacity>
);

const DetailModal = ({ item, onClose }) => (
    <View style={styles.detailContainer}>
        <View style={[styles.detailHeader, { backgroundColor: item.color }]}>
            <TouchableOpacity onPress={onClose} style={styles.backBtn}>
                <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.detailTitle}>{item.title}</Text>
        </View>
        <View style={styles.detailBody}>
            <View style={styles.categoryBadge}>
                <Text style={[styles.categoryBadgeText, { color: item.color }]}>{item.category}</Text>
            </View>
            <Text style={styles.detailContent}>{item.content}</Text>
            <View style={styles.tipBox}>
                <MaterialCommunityIcons name="lightbulb-outline" size={20} color={COLORS.secondary} />
                <Text style={styles.tipText}>Daha fazla bilgi için diyabet eğitimcinizle görüşün.</Text>
            </View>
        </View>
    </View>
);

const EducationScreen = () => {
    const [selected, setSelected] = useState(null);

    if (selected) {
        return <DetailModal item={selected} onClose={() => setSelected(null)} />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={EDUCATION_DATA}
                renderItem={({ item }) => <EducationCard item={item} onPress={setSelected} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <MaterialCommunityIcons name="school" size={32} color={COLORS.white} />
                        <Text style={styles.headerTitle}>Eğitim Merkezi</Text>
                        <Text style={styles.headerSub}>GDM hakkında bilmeniz gereken her şey</Text>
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
        backgroundColor: COLORS.accent,
        padding: 24,
        alignItems: 'center',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        marginBottom: 16,
        ...SHADOWS.medium,
    },
    headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 8 },
    headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: SIZES.radius,
        padding: 14,
        ...SHADOWS.light,
    },
    iconBox: {
        width: 52, height: 52, borderRadius: 14,
        alignItems: 'center', justifyContent: 'center',
        marginRight: 12,
    },
    cardContent: { flex: 1 },
    category: { fontSize: 11, fontWeight: '700', marginBottom: 2, textTransform: 'uppercase' },
    title: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 4 },
    description: { fontSize: 12, color: COLORS.textLight, lineHeight: 18 },
    footer: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    duration: { fontSize: 11, color: COLORS.textLight, marginLeft: 4 },
    // Detail
    detailContainer: { flex: 1, backgroundColor: COLORS.background },
    detailHeader: {
        padding: 20, paddingTop: 50,
        flexDirection: 'row', alignItems: 'center',
    },
    backBtn: { marginRight: 12 },
    detailTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', flex: 1 },
    detailBody: { padding: 20 },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 12, paddingVertical: 4,
        borderRadius: 20, marginBottom: 16,
    },
    categoryBadgeText: { fontSize: 12, fontWeight: '700' },
    detailContent: { fontSize: 16, color: COLORS.text, lineHeight: 26 },
    tipBox: {
        flexDirection: 'row', alignItems: 'flex-start',
        backgroundColor: '#FFF9E6', borderRadius: 12,
        padding: 14, marginTop: 24, borderLeftWidth: 3,
        borderLeftColor: COLORS.secondary,
    },
    tipText: { flex: 1, fontSize: 13, color: COLORS.text, marginLeft: 8, lineHeight: 20 },
});

export default EducationScreen;
