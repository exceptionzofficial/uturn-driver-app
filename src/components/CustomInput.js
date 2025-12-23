import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, spacing, typography, borderRadius } from '../theme/theme';

const CustomInput = ({
    label, placeholder, value, onChangeText, leftIcon, rightIcon, onRightIconPress,
    secureTextEntry, keyboardType = 'default', required, error, editable = true,
    multiline, numberOfLines, maxLength,
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>
            {label && (
                <Text style={styles.label}>
                    {label}
                    {required && <Text style={styles.required}> *</Text>}
                </Text>
            )}
            <View style={[styles.inputContainer, error && styles.inputError, !editable && styles.inputDisabled]}>
                {leftIcon && <Icon name={leftIcon} size={20} color={colors.textMuted} style={styles.leftIcon} />}
                <TextInput
                    style={[styles.input, multiline && styles.multilineInput]}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textMuted}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    editable={editable}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    maxLength={maxLength}
                />
                {secureTextEntry && (
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Icon name={showPassword ? 'eye-off' : 'eye'} size={20} color={colors.textMuted} />
                    </TouchableOpacity>
                )}
                {rightIcon && !secureTextEntry && (
                    <TouchableOpacity onPress={onRightIconPress}>
                        <Icon name={rightIcon} size={20} color={colors.textMuted} />
                    </TouchableOpacity>
                )}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: spacing.md },
    label: { ...typography.bodySmall, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
    required: { color: colors.secondary },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md },
    input: { flex: 1, ...typography.body, color: colors.text, paddingVertical: spacing.md },
    multilineInput: { minHeight: 80, textAlignVertical: 'top' },
    leftIcon: { marginRight: spacing.sm },
    inputError: { borderColor: colors.secondary },
    inputDisabled: { backgroundColor: colors.border, opacity: 0.7 },
    errorText: { ...typography.caption, color: colors.secondary, marginTop: spacing.xs },
});

export default CustomInput;
