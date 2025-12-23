// UTurn Driver App Theme - Yellow, Red, Green, Blue

export const colors = {
    // Primary Colors
    primary: '#FFD700',        // Yellow - Main branding
    primaryDark: '#FFC107',
    primaryLight: '#FFEB3B',

    secondary: '#E53935',      // Red - Alerts, CTAs
    secondaryDark: '#C62828',
    secondaryLight: '#EF5350',

    success: '#43A047',        // Green - Available, Success
    successDark: '#2E7D32',
    successLight: '#66BB6A',

    info: '#1E88E5',           // Blue - Info, Links
    infoDark: '#1565C0',
    infoLight: '#42A5F5',

    // Status Colors
    available: '#43A047',
    offline: '#9E9E9E',
    inJob: '#FF9800',
    waiting: '#FF9800',
    sos: '#D32F2F',

    // UI Colors
    background: '#FFFFFF',
    surface: '#F5F5F5',
    border: '#E0E0E0',

    // Text Colors
    text: '#212121',
    textLight: '#616161',
    textMuted: '#9E9E9E',
    textOnPrimary: '#212121',
    textOnDark: '#FFFFFF',
    textOnSuccess: '#FFFFFF',
    textOnInfo: '#FFFFFF',

    // Document Status
    verified: '#43A047',
    pending: '#FF9800',
    rejected: '#E53935',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
};

export const borderRadius = {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
};

export const typography = {
    h1: { fontSize: 32, fontWeight: '700', lineHeight: 40 },
    h2: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
    h3: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
    body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
    bodySmall: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
    caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
    button: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
};

export const shadows = {
    sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
    md: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 4 },
    lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 8 },
};

export default { colors, spacing, borderRadius, typography, shadows };
