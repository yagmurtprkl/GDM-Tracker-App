import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQ_DATA = [
    {
        id: '1',
        category: 'Genel',
        question: 'Gestasyonel diyabet bebeğime zarar verir mi?',
        answer: 'Kan şekeri kontrol altında tutulduğunda bebek sağlığı korunabilir. Kontrol edilmeyen GDM; makrozomi (iri bebek), hipoglisemi ve solunum sorunlarına yol açabilir. Düzenli takip ve tedavi ile riskler önemli ölçüde azaltılabilir.',
    },
    {
        id: '2',
        category: 'Genel',
        question: 'GDM geçici mi, yoksa ömür boyu sürer mi?',
        answer: 'GDM genellikle doğumdan sonra kendiliğinden geçer. Ancak ilerleyen yıllarda tip 2 diyabet geliştirme riskiniz artar. Doğumdan 6-12 hafta sonra tekrar glikoz testi yaptırmanız önerilir.',
    },
    {
        id: '3',
        category: 'Beslenme',
        question: 'GDM\'de meyve yiyebilir miyim?',
        answer: 'Evet, ancak miktarına dikkat etmelisiniz. Düşük glisemik indeksli meyveler tercih edin: elma, armut, çilek, şeftali. Muz, üzüm ve kavun gibi yüksek şekerli meyveleri sınırlı tüketin. Bir öğünde 1 küçük porsiyon (80-100 gr) meyve yeterlidir.',
    },
    {
        id: '4',
        category: 'Beslenme',
        question: 'Kaç öğün yemeliyim?',
        answer: '3 ana öğün ve 2-3 ara öğün şeklinde beslenin. Uzun süre aç kalmak kan şekerini dengesizleştirir. Ara öğünler için: bir avuç kuruyemiş, yoğurt veya peynirli tam buğday ekmeği idealdir.',
    },
    {
        id: '5',
        category: 'Egzersiz',
        question: 'Gebelikte egzersiz yapmak güvenli mi?',
        answer: 'Evet, komplikasyon olmayan gebeliklerde egzersiz önerilir. Günde 30 dakika yürüyüş, yüzme veya gebelik yogası uygundur. Nefes darlığı, ağrı veya kanama durumunda egzersizi durdurun ve doktorunuza danışın.',
    },
    {
        id: '6',
        category: 'Egzersiz',
        question: 'Ne zaman egzersiz yapmamalıyım?',
        answer: 'Kan şekeriniz 60 mg/dL\'nin altında veya 250 mg/dL\'nin üzerindeyse egzersiz yapmayın. Erken doğum riski, plasenta previa veya preeklampsi tanısı varsa doktorunuzun onayı olmadan egzersiz yapmayın.',
    },
    {
        id: '7',
        category: 'Kan Şekeri',
        question: 'Normal kan şekeri değerleri nelerdir?',
        answer: 'GDM\'de hedef değerler:\n• Sabah açlık: < 95 mg/dL\n• Yemekten 1 saat sonra: < 140 mg/dL\n• Yemekten 2 saat sonra: < 120 mg/dL\nBu değerlerin dışına çıkıldığında doktorunuzu bilgilendirin.',
    },
    {
        id: '8',
        category: 'Kan Şekeri',
        question: 'Kan şekerim düştüğünde ne yapmalıyım?',
        answer: '4-5 kesme şeker veya 150-200 ml meyve suyu tüketin. 15 dakika bekleyin ve tekrar ölçün. Hâlâ düşükse işlemi tekrarlayın. Ek olarak bir ara öğün alın. Sık yaşanıyorsa diyabet ekibinizi arayın.',
    },
    {
        id: '9',
        category: 'İnsülin',
        question: 'İnsülin bağımlılık yapar mı?',
        answer: "Hayır. İnsülin vücudun zaten ürettiği doğal bir hormondur. Bağımlılık yapmaz. GDM'de kullanılan insülin kandaki şekeri normale döndürmek içindir; doğumdan sonra genellikle ihtiyaç kalmaz.",
    },
    {
        id: '10',
        category: 'Doğum',
        question: 'GDM olunca sezaryen olmak zorunda mıyım?',
        answer: 'GDM tek başına sezaryen endikasyonu değildir. Bebeğin büyüklüğü, konumu ve annenin genel durumuna göre karar verilir. Pek çok GDM vakasında normal doğum mümkündür.',
    },
];

const CATEGORIES = ['Tümü', 'Genel', 'Beslenme', 'Egzersiz', 'Kan Şekeri', 'İnsülin', 'Doğum'];

const FAQItem = ({ item }) => {
    const [expanded, setExpanded] = useState(false);

    const toggle = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded(!expanded);
    };

    return (
        <TouchableOpacity style={styles.faqCard} onPress={toggle} activeOpacity={0.8}>
            <View style={styles.questionRow}>
                <Text style={styles.question}>{item.question}</Text>
                <MaterialCommunityIcons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={22}
                    color={COLORS.primary}
                />
            </View>
            {expanded && (
                <View style={styles.answerContainer}>
                    <View style={styles.divider} />
                    <Text style={styles.answer}>{item.answer}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const FAQScreen = () => {
    const [activeCategory, setActiveCategory] = useState('Tümü');

    const filtered = activeCategory === 'Tümü'
        ? FAQ_DATA
        : FAQ_DATA.filter(f => f.category === activeCategory);

    return (
        <View style={styles.container}>
            <FlatList
                data={filtered}
                renderItem={({ item }) => <FAQItem item={item} />}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <>
                        <View style={styles.header}>
                            <MaterialCommunityIcons name="frequently-asked-questions" size={36} color="#fff" />
                            <Text style={styles.headerTitle}>Sıkça Sorulan Sorular</Text>
                            <Text style={styles.headerSub}>GDM hakkında merak ettikleriniz</Text>
                        </View>
                        <FlatList
                            horizontal
                            data={CATEGORIES}
                            keyExtractor={c => c}
                            contentContainerStyle={styles.catList}
                            showsHorizontalScrollIndicator={false}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.catChip, activeCategory === item && styles.catChipActive]}
                                    onPress={() => setActiveCategory(item)}
                                >
                                    <Text style={[styles.catText, activeCategory === item && styles.catTextActive]}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    </>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    list: { paddingBottom: 30 },
    header: {
        backgroundColor: COLORS.secondary,
        padding: 24, paddingTop: 20,
        alignItems: 'center',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
        marginBottom: 8,
        ...SHADOWS.medium,
    },
    headerTitle: { color: COLORS.text, fontSize: 20, fontWeight: 'bold', marginTop: 8 },
    headerSub: { color: COLORS.textLight, fontSize: 13, marginTop: 4 },
    catList: { paddingHorizontal: 16, paddingVertical: 12 },
    catChip: {
        paddingHorizontal: 16, paddingVertical: 8,
        borderRadius: 20, backgroundColor: '#efefef',
        marginRight: 8,
    },
    catChipActive: { backgroundColor: COLORS.primary },
    catText: { fontSize: 13, color: COLORS.textLight, fontWeight: '600' },
    catTextActive: { color: '#fff' },
    faqCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: 16, marginBottom: 10,
        borderRadius: SIZES.radius,
        padding: 16,
        ...SHADOWS.light,
    },
    questionRow: { flexDirection: 'row', alignItems: 'flex-start' },
    question: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text, lineHeight: 22, marginRight: 8 },
    answerContainer: { marginTop: 4 },
    divider: { height: 1, backgroundColor: '#f0f0f0', marginBottom: 10 },
    answer: { fontSize: 14, color: COLORS.textLight, lineHeight: 22 },
});

export default FAQScreen;
