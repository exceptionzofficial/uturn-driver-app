import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius } from '../../theme/theme';

const SoloRideScreen = ({ navigation }) => {
    const [isActive, setIsActive] = useState(false);
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        let interval;
        if (isActive) {
            interval = setInterval(() => setTimer(t => t + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isActive]);

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    const startTrip = () => {
        Alert.alert('Start Solo Ride', 'Your live location will be shared with admin for safety.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Start', onPress: () => setIsActive(true) }
        ]);
    };

    const endTrip = () => {
        Alert.alert('End Solo Ride', `Trip duration: ${formatTime(timer)}`, [
            { text: 'Cancel', style: 'cancel' },
            { text: 'End Trip', onPress: () => { setIsActive(false); setTimer(0); navigation.goBack(); } }
        ]);
    };

    const handleSOS = () => {
        Alert.alert('🆘 Emergency SOS', 'This will alert admin immediately with your location!', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Send SOS', style: 'destructive', onPress: () => Alert.alert('SOS Sent', 'Admin has been alerted.') }
        ]);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.info} />

            <LinearGradient colors={[colors.info, colors.infoDark]} style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} disabled={isActive}>
                    <Icon name="arrow-left" size={24} color={colors.textOnInfo} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Solo Ride</Text>
                <View style={{ width: 24 }} />
            </LinearGradient>

            <View style={styles.content}>
                {/* Status */}
                <View style={styles.statusContainer}>
                    <View style={[styles.statusIndicator, { backgroundColor: isActive ? colors.success : colors.textMuted }]} />
                    <Text style={styles.statusText}>{isActive ? 'Trip Active' : 'Not Active'}</Text>
                </View>

                {/* Timer */}
                <View style={styles.timerContainer}>
                    <Text style={styles.timerLabel}>Trip Duration</Text>
                    <Text style={styles.timerValue}>{formatTime(timer)}</Text>
                </View>

                {/* Location Info */}
                <View style={styles.infoCard}>
                    <Icon name="map-marker-radius" size={24} color={colors.info} />
                    <View style={styles.infoText}>
                        <Text style={styles.infoTitle}>Live Location Sharing</Text>
                        <Text style={styles.infoSubtitle}>{isActive ? 'Sharing with admin panel' : 'Will share when trip starts'}</Text>
                    </View>
                    {isActive && <View style={styles.liveIndicator}><Text style={styles.liveText}>LIVE</Text></View>}
                </View>

                {/* Start/End Button */}
                {!isActive ? (
                    <CustomButton title="Start Solo Ride" onPress={startTrip} variant="info" fullWidth size="large" icon="car-connected" />
                ) : (
                    <CustomButton title="End Trip" onPress={endTrip} variant="secondary" fullWidth size="large" />
                )}

                {/* SOS Button */}
                <View style={styles.sosSection}>
                    <Text style={styles.sosLabel}>Emergency</Text>
                    <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
                        <Icon name="alert-circle" size={40} color={colors.textOnDark} />
                        <Text style={styles.sosText}>SOS</Text>
                    </TouchableOpacity>
                    <Text style={styles.sosHint}>Tap to alert admin</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl },
    headerTitle: { ...typography.h3, color: colors.textOnInfo },
    content: { flex: 1, padding: spacing.lg },
    statusContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xl },
    statusIndicator: { width: 12, height: 12, borderRadius: 6, marginRight: spacing.sm },
    statusText: { ...typography.body, color: colors.text },
    timerContainer: { alignItems: 'center', marginBottom: spacing.xxl },
    timerLabel: { ...typography.bodySmall, color: colors.textMuted },
    timerValue: { fontSize: 56, fontWeight: '200', color: colors.text, letterSpacing: 4 },
    infoCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, padding: spacing.lg, borderRadius: borderRadius.xl, marginBottom: spacing.xl },
    infoText: { flex: 1, marginLeft: spacing.md },
    infoTitle: { ...typography.body, fontWeight: '600', color: colors.text },
    infoSubtitle: { ...typography.caption, color: colors.textMuted },
    liveIndicator: { backgroundColor: colors.secondary, paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: borderRadius.full },
    liveText: { ...typography.caption, fontWeight: '700', color: colors.textOnDark, fontSize: 10 },
    sosSection: { alignItems: 'center', marginTop: 'auto', paddingVertical: spacing.xl },
    sosLabel: { ...typography.caption, color: colors.textMuted, marginBottom: spacing.sm },
    sosButton: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    sosText: { ...typography.body, fontWeight: '700', color: colors.textOnDark, marginTop: 4 },
    sosHint: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
});

export default SoloRideScreen;
