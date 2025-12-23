import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image, KeyboardAvoidingView, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const LoginScreen = ({ navigation }) => {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigation.replace('MainTabs');
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <LinearGradient colors={[colors.primary, colors.info]} style={styles.header}>
                        <View style={styles.logoCircle}>
                            <Text style={styles.logoEmoji}>🚗</Text>
                        </View>
                        <Text style={styles.headerTitle}>Welcome Driver!</Text>
                        <Text style={styles.headerSubtitle}>Login to start earning</Text>
                    </LinearGradient>

                    {/* Form */}
                    <View style={styles.formContainer}>
                        <CustomInput
                            label="Phone Number"
                            placeholder="Enter your mobile number"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            leftIcon="phone"
                            required
                        />
                        <CustomInput
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            leftIcon="lock"
                            required
                        />

                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        <CustomButton title="Login" onPress={handleLogin} loading={loading} fullWidth style={styles.loginButton} />

                        {/* Register Options */}
                        <View style={styles.registerSection}>
                            <Text style={styles.registerText}>New to UTurn?</Text>

                            <TouchableOpacity style={styles.registerOption} onPress={() => navigation.navigate('DriverRegister')}>
                                <View style={[styles.registerIcon, { backgroundColor: colors.success + '20' }]}>
                                    <Icon name="car" size={24} color={colors.success} />
                                </View>
                                <View style={styles.registerOptionText}>
                                    <Text style={styles.registerTitle}>Register as Driver</Text>
                                    <Text style={styles.registerSubtitle}>I have my own vehicle</Text>
                                </View>
                                <Icon name="chevron-right" size={24} color={colors.textMuted} />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.registerOption} onPress={() => navigation.navigate('ActingDriverRegister')}>
                                <View style={[styles.registerIcon, { backgroundColor: colors.info + '20' }]}>
                                    <Icon name="account" size={24} color={colors.info} />
                                </View>
                                <View style={styles.registerOptionText}>
                                    <Text style={styles.registerTitle}>Register as Acting Driver</Text>
                                    <Text style={styles.registerSubtitle}>I don't have my own vehicle</Text>
                                </View>
                                <Icon name="chevron-right" size={24} color={colors.textMuted} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    keyboardView: { flex: 1 },
    scrollContent: { flexGrow: 1 },
    header: { paddingTop: spacing.xxl * 2, paddingBottom: spacing.xxl, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
    logoEmoji: { fontSize: 40 },
    headerTitle: { ...typography.h2, color: colors.textOnPrimary },
    headerSubtitle: { ...typography.body, color: colors.textOnPrimary, opacity: 0.9 },
    formContainer: { padding: spacing.lg, paddingTop: spacing.xl },
    forgotPassword: { alignSelf: 'flex-end', marginBottom: spacing.lg },
    forgotPasswordText: { ...typography.bodySmall, color: colors.info },
    loginButton: { marginBottom: spacing.xl },
    registerSection: { marginTop: spacing.md },
    registerText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.md },
    registerOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: spacing.md, borderRadius: borderRadius.lg, marginBottom: spacing.sm, ...shadows.sm },
    registerIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
    registerOptionText: { flex: 1, marginLeft: spacing.md },
    registerTitle: { ...typography.body, fontWeight: '600', color: colors.text },
    registerSubtitle: { ...typography.caption, color: colors.textMuted },
});

export default LoginScreen;
