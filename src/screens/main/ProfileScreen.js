import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const ProfileScreen = ({ navigation }) => {
    const driverData = {
        name: 'Rajesh Kumar', phone: '+91 98765 43210', vehicleNumber: 'TN 01 AB 1234',
        vehicleType: 'Sedan', rating: 4.8, totalTrips: 1250, plan: 'Pro', documents: { aadhar: 'verified', licence: 'verified', rc: 'verified', insurance: 'pending' }
    };

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: () => navigation.replace('Login') }
        ]);
    };

    const MenuItem = ({ icon, iconColor, title, subtitle, onPress }) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={[styles.menuIcon, { backgroundColor: (iconColor || colors.primary) + '15' }]}>
                <Icon name={icon} size={22} color={iconColor || colors.primary} />
            </View>
            <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{title}</Text>
                {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
            </View>
            <Icon name="chevron-right" size={22} color={colors.textMuted} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Profile Header */}
                <View style={styles.headerCard}>
                    <View style={styles.avatarContainer}>
                        <Icon name="account" size={40} color={colors.primary} />
                    </View>
                    <View style={styles.headerInfo}>
                        <Text style={styles.name}>{driverData.name}</Text>
                        <View style={styles.ratingRow}>
                            <Icon name="star" size={16} color={colors.primary} />
                            <Text style={styles.ratingText}>{driverData.rating} • {driverData.totalTrips} trips</Text>
                        </View>
                    </View>
                </View>

                {/* Subscription */}
                <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.subscriptionCard}>
                    <Icon name="crown" size={24} color={colors.textOnPrimary} />
                    <Text style={styles.subscriptionText}>{driverData.plan} Plan Active</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Subscription')}>
                        <Text style={styles.upgradeText}>Manage →</Text>
                    </TouchableOpacity>
                </LinearGradient>

                {/* Vehicle Info */}
                <View style={styles.vehicleCard}>
                    <Text style={styles.sectionTitle}>Vehicle Details</Text>
                    <View style={styles.vehicleRow}>
                        <Icon name="car" size={20} color={colors.info} />
                        <Text style={styles.vehicleText}>{driverData.vehicleNumber} • {driverData.vehicleType}</Text>
                    </View>
                </View>

                {/* Documents */}
                <View style={styles.documentsCard}>
                    <Text style={styles.sectionTitle}>Documents</Text>
                    {Object.entries(driverData.documents).map(([doc, status]) => (
                        <View key={doc} style={styles.docRow}>
                            <Text style={styles.docName}>{doc.charAt(0).toUpperCase() + doc.slice(1)}</Text>
                            <View style={[styles.docStatus, { backgroundColor: status === 'verified' ? colors.success + '15' : colors.pending + '15' }]}>
                                <Icon name={status === 'verified' ? 'check' : 'clock'} size={14} color={status === 'verified' ? colors.success : colors.pending} />
                                <Text style={[styles.docStatusText, { color: status === 'verified' ? colors.success : colors.pending }]}>{status}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Menu */}
                <View style={styles.menuCard}>
                    <MenuItem icon="wallet" iconColor={colors.success} title="Wallet" onPress={() => navigation.navigate('Wallet')} />
                    <MenuItem icon="chart-pie" iconColor={colors.info} title="Budget Tracker" onPress={() => navigation.navigate('BudgetTracker')} />
                    <MenuItem icon="cog" iconColor={colors.textMuted} title="Settings" onPress={() => navigation.navigate('Settings')} />
                    <MenuItem icon="help-circle" iconColor={colors.primary} title="Help & Support" onPress={() => { }} />
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Icon name="logout" size={20} color={colors.secondary} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <Text style={styles.versionText}>UTurn Driver v1.0.0</Text>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    scrollContent: { padding: spacing.lg, paddingTop: spacing.xl },
    headerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.sm },
    avatarContainer: { width: 70, height: 70, borderRadius: 35, backgroundColor: colors.primary + '20', justifyContent: 'center', alignItems: 'center' },
    headerInfo: { marginLeft: spacing.md, flex: 1 },
    name: { ...typography.h2, color: colors.text },
    ratingRow: { flexDirection: 'row', alignItems: 'center' },
    ratingText: { ...typography.bodySmall, color: colors.textLight, marginLeft: 4 },
    subscriptionCard: { flexDirection: 'row', alignItems: 'center', borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    subscriptionText: { ...typography.body, fontWeight: '600', color: colors.textOnPrimary, flex: 1, marginLeft: spacing.sm },
    upgradeText: { ...typography.bodySmall, color: colors.textOnPrimary, opacity: 0.9 },
    vehicleCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.sm },
    sectionTitle: { ...typography.bodySmall, fontWeight: '600', color: colors.textMuted, marginBottom: spacing.md, textTransform: 'uppercase' },
    vehicleRow: { flexDirection: 'row', alignItems: 'center' },
    vehicleText: { ...typography.body, color: colors.text, marginLeft: spacing.sm },
    documentsCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.sm },
    docRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
    docName: { ...typography.body, color: colors.text },
    docStatus: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: borderRadius.full },
    docStatusText: { ...typography.caption, fontWeight: '600', marginLeft: 4, textTransform: 'capitalize' },
    menuCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, marginBottom: spacing.lg, ...shadows.sm },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
    menuIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    menuContent: { flex: 1, marginLeft: spacing.md },
    menuTitle: { ...typography.body, color: colors.text },
    menuSubtitle: { ...typography.caption, color: colors.textMuted },
    logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.secondary + '10', padding: spacing.md, borderRadius: borderRadius.lg },
    logoutText: { ...typography.body, color: colors.secondary, fontWeight: '600', marginLeft: spacing.sm },
    versionText: { ...typography.caption, color: colors.textMuted, textAlign: 'center', marginTop: spacing.lg },
});

export default ProfileScreen;
