import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Switch, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const HomeScreen = ({ navigation }) => {
    const [isAvailable, setIsAvailable] = useState(false);
    const driverData = { name: 'Rajesh Kumar', rating: 4.8, todayEarnings: 1850, todayTrips: 5, walletBalance: 2500 };

    const toggleAvailability = (value) => {
        setIsAvailable(value);
        Alert.alert(value ? '🟢 You are now Available' : '🔴 You are now Offline',
            value ? 'Drivers will start receiving ride requests.' : 'You will not receive any new requests.');
    };

    const handleSoloRide = () => {
        Alert.alert('🚗 Solo Ride', 'Start a personal trip with location sharing to admin for your safety?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Start Trip', onPress: () => navigation.navigate('SoloRide') }
        ]);
    };

    const handleSOS = () => {
        Alert.alert('🆘 Emergency SOS', 'This will alert the admin with your live location immediately!', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Send SOS', style: 'destructive', onPress: () => Alert.alert('SOS Sent', 'Admin has been alerted with your location.') }
        ]);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.avatarContainer}>
                        <Icon name="account" size={28} color={colors.primary} />
                    </View>
                    <View style={styles.headerText}>
                        <Text style={styles.greeting}>Hello, {driverData.name.split(' ')[0]} 👋</Text>
                        <View style={styles.ratingRow}>
                            <Icon name="star" size={14} color={colors.primary} />
                            <Text style={styles.ratingText}>{driverData.rating}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.walletButton} onPress={() => navigation.navigate('Wallet')}>
                        <Icon name="wallet" size={20} color={colors.success} />
                        <Text style={styles.walletAmount}>₹{(driverData.walletBalance / 1000).toFixed(1)}K</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.notificationButton}>
                        <Icon name="bell-outline" size={22} color={colors.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Availability Toggle */}
                <View style={[styles.statusCard, { backgroundColor: isAvailable ? colors.available + '15' : colors.offline + '15' }]}>
                    <View style={styles.statusLeft}>
                        <View style={[styles.statusDot, { backgroundColor: isAvailable ? colors.available : colors.offline }]} />
                        <View>
                            <Text style={styles.statusTitle}>{isAvailable ? 'Available' : 'Offline'}</Text>
                            <Text style={styles.statusSubtitle}>{isAvailable ? 'Receiving ride requests' : 'Not receiving requests'}</Text>
                        </View>
                    </View>
                    <Switch
                        value={isAvailable}
                        onValueChange={toggleAvailability}
                        trackColor={{ false: colors.border, true: colors.success + '50' }}
                        thumbColor={isAvailable ? colors.success : colors.textMuted}
                    />
                </View>

                {/* Today's Stats */}
                <View style={styles.statsRow}>
                    <LinearGradient colors={[colors.success, colors.successDark]} style={styles.statCard}>
                        <Icon name="cash-multiple" size={24} color={colors.textOnSuccess} />
                        <Text style={styles.statValue}>₹{driverData.todayEarnings}</Text>
                        <Text style={styles.statLabel}>Today's Earnings</Text>
                    </LinearGradient>
                    <LinearGradient colors={[colors.info, colors.infoDark]} style={styles.statCard}>
                        <Icon name="car-multiple" size={24} color={colors.textOnInfo} />
                        <Text style={styles.statValue}>{driverData.todayTrips}</Text>
                        <Text style={styles.statLabel}>Trips Today</Text>
                    </LinearGradient>
                </View>

                {/* Quick Actions */}
                <View style={styles.actionsSection}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Subscription')}>
                            <View style={[styles.actionIcon, { backgroundColor: colors.primary + '20' }]}>
                                <Icon name="crown" size={24} color={colors.primary} />
                            </View>
                            <Text style={styles.actionText}>Subscription</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('BudgetTracker')}>
                            <View style={[styles.actionIcon, { backgroundColor: colors.info + '20' }]}>
                                <Icon name="chart-pie" size={24} color={colors.info} />
                            </View>
                            <Text style={styles.actionText}>Budget</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Settings')}>
                            <View style={[styles.actionIcon, { backgroundColor: colors.textMuted + '20' }]}>
                                <Icon name="cog" size={24} color={colors.textMuted} />
                            </View>
                            <Text style={styles.actionText}>Settings</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Solo Ride & SOS */}
                <View style={styles.safetySection}>
                    <Text style={styles.sectionTitle}>Safety Features</Text>
                    <TouchableOpacity style={styles.soloRideButton} onPress={handleSoloRide}>
                        <LinearGradient colors={[colors.info, colors.infoDark]} style={styles.soloRideGradient}>
                            <Icon name="car-connected" size={32} color={colors.textOnInfo} />
                            <View style={styles.soloRideText}>
                                <Text style={styles.soloRideTitle}>Solo Ride</Text>
                                <Text style={styles.soloRideSubtitle}>Personal trip with location sharing</Text>
                            </View>
                            <Icon name="chevron-right" size={24} color={colors.textOnInfo} />
                        </LinearGradient>
                    </TouchableOpacity>

                    <CustomButton title="🆘 Emergency SOS" onPress={handleSOS} variant="sos" fullWidth icon="alert-circle" />
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerLeft: { flexDirection: 'row', alignItems: 'center' },
    avatarContainer: { width: 50, height: 50, borderRadius: 25, backgroundColor: colors.primary + '20', justifyContent: 'center', alignItems: 'center' },
    headerText: { marginLeft: spacing.sm },
    greeting: { ...typography.body, fontWeight: '600', color: colors.text },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    ratingText: { ...typography.caption, color: colors.textLight, marginLeft: 4 },
    headerRight: { flexDirection: 'row', alignItems: 'center' },
    walletButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.success + '15', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: borderRadius.full, marginRight: spacing.sm },
    walletAmount: { ...typography.caption, fontWeight: '700', color: colors.success, marginLeft: 4 },
    notificationButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { padding: spacing.lg },
    statusCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.lg, borderRadius: borderRadius.xl, marginBottom: spacing.lg },
    statusLeft: { flexDirection: 'row', alignItems: 'center' },
    statusDot: { width: 14, height: 14, borderRadius: 7, marginRight: spacing.md },
    statusTitle: { ...typography.body, fontWeight: '700', color: colors.text },
    statusSubtitle: { ...typography.caption, color: colors.textMuted },
    statsRow: { flexDirection: 'row', marginBottom: spacing.lg },
    statCard: { flex: 1, padding: spacing.lg, borderRadius: borderRadius.xl, marginRight: spacing.sm, alignItems: 'center' },
    statValue: { ...typography.h2, color: colors.textOnSuccess, marginTop: spacing.sm },
    statLabel: { ...typography.caption, color: colors.textOnSuccess, opacity: 0.9 },
    actionsSection: { marginBottom: spacing.lg },
    sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
    actionsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
    actionButton: { alignItems: 'center', width: '30%' },
    actionIcon: { width: 56, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.xs },
    actionText: { ...typography.caption, color: colors.text },
    safetySection: { marginBottom: spacing.lg },
    soloRideButton: { marginBottom: spacing.md },
    soloRideGradient: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, borderRadius: borderRadius.xl },
    soloRideText: { flex: 1, marginLeft: spacing.md },
    soloRideTitle: { ...typography.body, fontWeight: '700', color: colors.textOnInfo },
    soloRideSubtitle: { ...typography.caption, color: colors.textOnInfo, opacity: 0.9 },
});

export default HomeScreen;
