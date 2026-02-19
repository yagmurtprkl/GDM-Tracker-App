export const COLORS = {
    primary: '#FF6F61', // Main salmon/pink color from screenshots
    secondary: '#FFD166', // Yellow for highlights (like the smiley face)
    accent: '#4D96FF', // Blue for info/training icons
    success: '#06D6A0', // Green for success messages
    warning: '#FFD166', // Yellow warning
    error: '#EF476F', // Red error
    background: '#F8F9FA', // Light grey background
    white: '#FFFFFF',
    text: '#2D3436', // Dark grey text
    textLight: '#636E72', // Light grey text
    shadow: '#000000',
};

export const SIZES = {
    base: 8,
    small: 12,
    font: 14,
    medium: 16,
    large: 18,
    extraLarge: 24,
    radius: 15, // As requested
};

export const SHADOWS = {
    light: {
        shadowColor: COLORS.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 2,
    },
    medium: {
        shadowColor: COLORS.shadow,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 5.46,
        elevation: 4,
    },
};
