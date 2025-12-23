import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, spacing } from '../../theme/theme';

const SplashScreen = ({ navigation }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
            Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
        ]).start();

        setTimeout(() => navigation.replace('Login'), 2500);
    }, []);

    return (
        <LinearGradient colors={[colors.primary, colors.info]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.primary} />
            <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                <View style={styles.logoCircle}>
                    <Text style={styles.logoText}>🚗</Text>
                </View>
                <Text style={styles.title}>UTurn Driver</Text>
                <Text style={styles.subtitle}>Partner App</Text>
            </Animated.View>
            <Animated.Text style={[styles.tagline, { opacity: fadeAnim }]}>Drive Smart. Earn More.</Animated.Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    logoContainer: { alignItems: 'center' },
    logoCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.lg },
    logoText: { fontSize: 60 },
    title: { ...typography.h1, color: colors.textOnPrimary, fontWeight: '800' },
    subtitle: { ...typography.h3, color: colors.textOnPrimary, opacity: 0.9 },
    tagline: { position: 'absolute', bottom: 60, ...typography.body, color: colors.textOnPrimary },
});

export default SplashScreen;
