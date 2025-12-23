import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, spacing, typography, borderRadius } from '../theme/theme';

const CustomButton = ({
    title, onPress, variant = 'primary', size = 'medium', loading = false, disabled = false,
    icon, iconPosition = 'left', fullWidth = false, style,
}) => {
    const variants = {
        primary: { gradient: [colors.primary, colors.primaryDark], text: colors.textOnPrimary },
        secondary: { gradient: [colors.secondary, colors.secondaryDark], text: colors.textOnDark },
        success: { gradient: [colors.success, colors.successDark], text: colors.textOnSuccess },
        info: { gradient: [colors.info, colors.infoDark], text: colors.textOnInfo },
        outline: { gradient: null, text: colors.primary, border: colors.primary },
        ghost: { gradient: null, text: colors.text },
        sos: { gradient: [colors.sos, colors.secondaryDark], text: colors.textOnDark },
    };

    const sizes = {
        small: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, fontSize: 14 },
        medium: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg, fontSize: 16 },
        large: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl, fontSize: 18 },
    };

    const config = variants[variant];
    const sizeConfig = sizes[size];

    const content = (
        <View style={styles.content}>
            {loading ? (
                <ActivityIndicator color={config.text} size="small" />
            ) : (
                <>
                    {icon && iconPosition === 'left' && <Icon name={icon} size={sizeConfig.fontSize + 4} color={config.text} style={styles.iconLeft} />}
                    <Text style={[styles.text, { color: config.text, fontSize: sizeConfig.fontSize }]}>{title}</Text>
                    {icon && iconPosition === 'right' && <Icon name={icon} size={sizeConfig.fontSize + 4} color={config.text} style={styles.iconRight} />}
                </>
            )}
        </View>
    );

    if (config.gradient) {
        return (
            <TouchableOpacity onPress={onPress} disabled={disabled || loading} style={[fullWidth && styles.fullWidth, style]} activeOpacity={0.8}>
                <LinearGradient colors={config.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={[styles.button, { paddingVertical: sizeConfig.paddingVertical, paddingHorizontal: sizeConfig.paddingHorizontal }, disabled && styles.disabled]}>
                    {content}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity onPress={onPress} disabled={disabled || loading} activeOpacity={0.7}
            style={[styles.button, { paddingVertical: sizeConfig.paddingVertical, paddingHorizontal: sizeConfig.paddingHorizontal, borderWidth: config.border ? 2 : 0, borderColor: config.border }, fullWidth && styles.fullWidth, disabled && styles.disabled, style]}>
            {content}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: { borderRadius: borderRadius.lg, alignItems: 'center', justifyContent: 'center' },
    content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    text: { ...typography.button, textAlign: 'center' },
    iconLeft: { marginRight: spacing.sm },
    iconRight: { marginLeft: spacing.sm },
    fullWidth: { width: '100%' },
    disabled: { opacity: 0.5 },
});

export default CustomButton;
