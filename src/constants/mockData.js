export const BLOOD_SUGAR_DATA = [
    {
        id: 1,
        mealType: 'Sabah',
        status: 'Açlık',
        date: '05-03-2023',
        time: '08:00',
        value: 95,
        insulinDose: '',
    },
    {
        id: 2,
        mealType: 'Sabah',
        status: 'Tokluk',
        date: '05-03-2023',
        time: '16:58:00',
        value: 60, // Low value for testing warning
        insulinDose: '',
    },
    {
        id: 3,
        mealType: 'Öğle',
        status: 'Açlık',
        date: '05-03-2023',
        time: '12:00',
        value: 110,
        insulinDose: '',
    },
];

export const ACTIVITY_DATA = [
    {
        id: 1,
        type: 'Yürüyüş',
        duration: 30, // minutes
        status: 'Yapıldı',
        date: '23-08-2022 08:25',
    },
    {
        id: 2,
        type: 'Yürüyüş',
        duration: 20,
        status: 'Yapıldı',
        date: '05-03-2023 14:17',
    },
];

export const GOALS_DATA = [
    {
        id: 1,
        title: 'Açlık Şekeri',
        target: '< 95 mg/dL',
        current: 95,
    },
    {
        id: 2,
        title: '1. Saat Tokluk',
        target: '< 140 mg/dL',
        current: 130,
    },
    {
        id: 3,
        title: 'Günlük Kalori',
        target: '2200 kcal',
        current: 1500,
    },
];

export const MENU_ITEMS = [
    {
        id: 'forms',
        title: 'Formlar',
        iconName: 'clipboard-text',
        screen: 'Formlar',
        color: '#FFD166', // Yellow
    },
    {
        id: 'education',
        title: 'Eğitimler',
        iconName: 'school',
        screen: 'EducationScreen', // Not implemented yet
        color: '#4D96FF', // Blue
    },
    {
        id: 'goals',
        title: 'Günlük Hedefler',
        iconName: 'target',
        screen: 'Günlük Hedefler',
        color: '#06D6A0', // Green
    },
    {
        id: 'faq',
        title: 'SSS',
        iconName: 'help-circle',
        screen: 'FAQScreen',
        color: '#FFD166',
    },
    {
        id: 'notifications',
        title: 'Bildirimler',
        iconName: 'bell',
        screen: 'NotificationsScreen',
        color: '#FFD166',
    },
    {
        id: 'survey',
        title: 'Anket',
        iconName: 'poll',
        screen: 'SurveyScreen',
        color: '#EF476F',
    },
    {
        id: 'whatsapp',
        title: 'Whatsapp Acil',
        iconName: 'whatsapp',
        screen: 'WhatsappScreen',
        color: '#06D6A0',
    },
];

export const FORM_ITEMS = [
    {
        id: 'blood_sugar',
        title: 'Kan Şekeri İzlem',
        iconName: 'water',
        screen: 'BloodSugar',
        color: '#EF476F',
    },
    {
        id: 'activity',
        title: 'Fiziksel Aktivite',
        iconName: 'human-handsup', // Or similar "run" icon
        screen: 'Activity',
        color: '#FFD166',
    },
    {
        id: 'nutrition',
        title: 'Beslenme Değerlendirme',
        iconName: 'food-apple',
        screen: 'Nutrition',
        color: '#06D6A0',
    },
];
