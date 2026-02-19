import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, SIZES } from '../constants/theme';

const QUESTIONS = [
    {
        id: 'q1',
        question: 'Gebelik sürecinizde genel sağlık durumunuzu nasıl değerlendiriyorsunuz?',
        type: 'rating', // 1-5 stars
    },
    {
        id: 'q2',
        question: 'Bu uygulamayı kullanmak ne kadar kolay?',
        type: 'rating',
    },
    {
        id: 'q3',
        question: 'Kan şekeri takibini düzenli yapıyor musunuz?',
        type: 'choice',
        options: ['Her gün yapıyorum', 'Çoğunlukla yapıyorum', 'Ara sıra yapıyorum', 'Yapamıyorum'],
    },
    {
        id: 'q4',
        question: 'Diyabetinizi yönetmede en çok hangi konuda zorlanıyorsunuz?',
        type: 'choice',
        options: ['Beslenme kontrolü', 'Düzenli egzersiz', 'İlaç/insülin takibi', 'Psikolojik uyum'],
    },
    {
        id: 'q5',
        question: 'Doğum sonrasında diyabet takibini sürdürmeyi planlıyor musunuz?',
        type: 'choice',
        options: ['Evet, mutlaka', 'Muhtemelen evet', 'Emin değilim', 'Hayır'],
    },
    {
        id: 'q6',
        question: 'Uygulama hakkında öneri veya yorumlarınız:',
        type: 'text',
    },
];

const RatingInput = ({ value, onChange }) => (
    <View style={styles.ratingRow}>
        {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity key={star} onPress={() => onChange(star)}>
                <MaterialCommunityIcons
                    name={star <= value ? 'star' : 'star-outline'}
                    size={36}
                    color={star <= value ? '#FFD166' : '#ccc'}
                    style={{ marginHorizontal: 4 }}
                />
            </TouchableOpacity>
        ))}
    </View>
);

const ChoiceInput = ({ options, value, onChange }) => (
    <View>
        {options.map(opt => (
            <TouchableOpacity
                key={opt}
                style={[styles.choiceBtn, value === opt && styles.choiceBtnActive]}
                onPress={() => onChange(opt)}
            >
                <MaterialCommunityIcons
                    name={value === opt ? 'radiobox-marked' : 'radiobox-blank'}
                    size={20}
                    color={value === opt ? COLORS.primary : '#bbb'}
                />
                <Text style={[styles.choiceText, value === opt && styles.choiceTextActive]}>{opt}</Text>
            </TouchableOpacity>
        ))}
    </View>
);

const SurveyScreen = () => {
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const setAnswer = (id, val) => {
        setAnswers(prev => ({ ...prev, [id]: val }));
    };

    const handleSubmit = () => {
        const answered = Object.keys(answers).length;
        if (answered < QUESTIONS.length - 1) { // Text is optional
            Alert.alert('Eksik Cevaplar', 'Lütfen tüm soruları cevaplayın.');
            return;
        }
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <View style={styles.successContainer}>
                <MaterialCommunityIcons name="check-circle" size={80} color={COLORS.success} />
                <Text style={styles.successTitle}>Teşekkürler! 🎉</Text>
                <Text style={styles.successText}>
                    Yanıtlarınız başarıyla gönderildi. Geri bildiriminiz uygulamanın geliştirilmesine büyük katkı sağlayacak.
                </Text>
                <TouchableOpacity style={styles.retryBtn} onPress={() => { setSubmitted(false); setAnswers({}); }}>
                    <Text style={styles.retryText}>Tekrar Doldur</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <MaterialCommunityIcons name="clipboard-list" size={36} color="#fff" />
                <Text style={styles.headerTitle}>Hasta Memnuniyet Anketi</Text>
                <Text style={styles.headerSub}>Görüşleriniz bizim için çok değerli</Text>
                <View style={styles.progressBar}>
                    <View style={[styles.progressFill, {
                        width: `${(Object.keys(answers).length / QUESTIONS.length) * 100}%`
                    }]} />
                </View>
                <Text style={styles.progressText}>
                    {Object.keys(answers).length} / {QUESTIONS.length} soru tamamlandı
                </Text>
            </View>

            {/* Questions */}
            {QUESTIONS.map((q, index) => (
                <View key={q.id} style={styles.questionCard}>
                    <Text style={styles.questionNumber}>Soru {index + 1}</Text>
                    <Text style={styles.questionText}>{q.question}</Text>

                    {q.type === 'rating' && (
                        <RatingInput
                            value={answers[q.id] || 0}
                            onChange={val => setAnswer(q.id, val)}
                        />
                    )}
                    {q.type === 'choice' && (
                        <ChoiceInput
                            options={q.options}
                            value={answers[q.id]}
                            onChange={val => setAnswer(q.id, val)}
                        />
                    )}
                    {q.type === 'text' && (
                        <TextInput
                            style={styles.textInput}
                            placeholder="Uygulamanızı buraya yazınız... (isteğe bağlı)"
                            multiline
                            numberOfLines={4}
                            value={answers[q.id] || ''}
                            onChangeText={val => setAnswer(q.id, val)}
                            placeholderTextColor={COLORS.textLight}
                        />
                    )}
                </View>
            ))}

            {/* Submit */}
            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                <MaterialCommunityIcons name="send" size={20} color="#fff" />
                <Text style={styles.submitText}>Anketi Gönder</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    content: { paddingBottom: 40 },
    header: {
        backgroundColor: '#9B5DE5',
        padding: 24, alignItems: 'center',
        borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
        marginBottom: 16, ...SHADOWS.medium,
    },
    headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 8 },
    headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4, marginBottom: 14 },
    progressBar: {
        width: '80%', height: 6, backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 3, overflow: 'hidden',
    },
    progressFill: { height: '100%', backgroundColor: '#FFD166', borderRadius: 3 },
    progressText: { color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 6 },
    questionCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: 16, marginBottom: 12,
        borderRadius: SIZES.radius, padding: 16,
        ...SHADOWS.light,
    },
    questionNumber: {
        fontSize: 11, fontWeight: '700',
        color: COLORS.primary, marginBottom: 6,
        textTransform: 'uppercase',
    },
    questionText: {
        fontSize: 15, fontWeight: '600',
        color: COLORS.text, lineHeight: 22, marginBottom: 14,
    },
    ratingRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 6 },
    choiceBtn: {
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 10, paddingHorizontal: 12,
        borderRadius: 10, borderWidth: 1, borderColor: '#eee',
        marginBottom: 8,
    },
    choiceBtnActive: { backgroundColor: '#FFF5F5', borderColor: COLORS.primary },
    choiceText: { fontSize: 14, color: COLORS.textLight, marginLeft: 10 },
    choiceTextActive: { color: COLORS.text, fontWeight: '600' },
    textInput: {
        borderWidth: 1, borderColor: '#ddd',
        borderRadius: 10, padding: 12,
        fontSize: 14, color: COLORS.text,
        minHeight: 100, textAlignVertical: 'top',
        backgroundColor: '#FAFAFA',
    },
    submitBtn: {
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
        backgroundColor: COLORS.primary, marginHorizontal: 16,
        padding: 16, borderRadius: SIZES.radius,
        ...SHADOWS.medium,
    },
    submitText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
    // Success
    successContainer: {
        flex: 1, backgroundColor: COLORS.background,
        alignItems: 'center', justifyContent: 'center',
        padding: 30,
    },
    successTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginTop: 16 },
    successText: {
        fontSize: 15, color: COLORS.textLight,
        textAlign: 'center', lineHeight: 24, marginTop: 12,
    },
    retryBtn: {
        marginTop: 24, paddingHorizontal: 30, paddingVertical: 12,
        borderRadius: 20, borderWidth: 1, borderColor: COLORS.primary,
    },
    retryText: { color: COLORS.primary, fontWeight: '600' },
});

export default SurveyScreen;
