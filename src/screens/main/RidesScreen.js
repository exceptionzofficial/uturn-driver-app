import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const MOCK_RIDES = [
    { id: 'R001', pickup: 'Chennai Airport', drop: 'T Nagar', time: '10:30 AM', distance: '25 km', fare: '₹650', status: 'incoming' },
    { id: 'R002', pickup: 'Anna Nagar', drop: 'Velachery', time: '11:00 AM', distance: '15 km', fare: '₹400', status: 'incoming' },
];

const MOCK_HISTORY = [
    { id: 'R003', pickup: 'Adyar', drop: 'Tambaram', date: 'Today, 9:00 AM', fare: '₹550', status: 'completed' },
    { id: 'R004', pickup: 'Guindy', drop: 'Anna Salai', date: 'Yesterday', fare: '₹300', status: 'completed' },
];

const RidesScreen = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('incoming');
    const [isInJob, setIsInJob] = useState(false);
    const [waitingTimer, setWaitingTimer] = useState(0);
    const [isWaiting, setIsWaiting] = useState(false);

    const handleAccept = (ride) => {
        Alert.alert('Accept Ride?', `Pickup: ${ride.pickup}\nFare: ${ride.fare}`, [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Accept', onPress: () => { setIsInJob(true); setActiveTab('active'); } }
        ]);
    };

    const toggleWaiting = () => {
        if (isWaiting) {
            const minutes = Math.floor(waitingTimer / 60);
            const charges = minutes * 2; // ₹2 per minute
            Alert.alert('Waiting Ended', `Duration: ${minutes} min\nCharges: ₹${charges}`);
            setIsWaiting(false);
            setWaitingTimer(0);
        } else {
            setIsWaiting(true);
            // Start timer (in real app, use setInterval)
        }
    };

    const completeRide = () => {
        Alert.alert('Complete Ride?', 'Mark this ride as completed?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Complete', onPress: () => { setIsInJob(false); setActiveTab('incoming'); } }
        ]);
    };

    const RideCard = ({ ride, isHistory }) => (
        <View style={[styles.rideCard, isHistory && styles.historyCard]}>
            <View style={styles.rideHeader}>
                <Text style={styles.rideId}>#{ride.id}</Text>
                {!isHistory && <Text style={styles.fareText}>{ride.fare}</Text>}
            </View>
            <View style={styles.routeContainer}>
                <View style={styles.routeItem}>
                    <Icon name="circle" size={10} color={colors.success} />
                    <Text style={styles.routeText}>{ride.pickup}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routeItem}>
                    <Icon name="map-marker" size={12} color={colors.secondary} />
                    <Text style={styles.routeText}>{ride.drop}</Text>
                </View>
            </View>
            <View style={styles.rideFooter}>
                {isHistory ? (
                    <>
                        <Text style={styles.dateText}>{ride.date}</Text>
                        <Text style={styles.fareTextSmall}>{ride.fare}</Text>
                    </>
                ) : (
                    <>
                        <View style={styles.detailRow}>
                            <Icon name="clock" size={14} color={colors.textMuted} />
                            <Text style={styles.detailText}>{ride.time}</Text>
                            <Icon name="map-marker-distance" size={14} color={colors.textMuted} style={{ marginLeft: 12 }} />
                            <Text style={styles.detailText}>{ride.distance}</Text>
                        </View>
                        <TouchableOpacity style={styles.acceptButton} onPress={() => handleAccept(ride)}>
                            <Text style={styles.acceptButtonText}>Accept</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );

    // Active Ride View (In Job mode)
    if (isInJob && activeTab === 'active') {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Active Ride</Text>
                    <View style={styles.inJobBadge}><Text style={styles.inJobText}>IN JOB</Text></View>
                </View>

                <View style={styles.activeRideContent}>
                    <LinearGradient colors={[colors.info, colors.infoDark]} style={styles.activeRideCard}>
                        <Text style={styles.activeRideLabel}>Pickup</Text>
                        <Text style={styles.activeRideLocation}>Chennai Airport, Terminal 1</Text>
                        <View style={styles.activeRouteLine} />
                        <Text style={styles.activeRideLabel}>Drop</Text>
                        <Text style={styles.activeRideLocation}>T Nagar, Chennai</Text>
                    </LinearGradient>

                    {/* Waiting Button */}
                    <TouchableOpacity style={[styles.waitingButton, isWaiting && styles.waitingButtonActive]} onPress={toggleWaiting}>
                        <Icon name={isWaiting ? 'timer-off' : 'timer'} size={24} color={isWaiting ? colors.textOnDark : colors.waiting} />
                        <Text style={[styles.waitingText, isWaiting && styles.waitingTextActive]}>
                            {isWaiting ? `Waiting: ${Math.floor(waitingTimer / 60)}:${String(waitingTimer % 60).padStart(2, '0')}` : 'Start Waiting Timer'}
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.activeActions}>
                        <TouchableOpacity style={styles.navigationButton}>
                            <Icon name="navigation" size={24} color={colors.info} />
                            <Text style={styles.navButtonText}>Navigate</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.callButton}>
                            <Icon name="phone" size={24} color={colors.success} />
                            <Text style={styles.callButtonText}>Call</Text>
                        </TouchableOpacity>
                    </View>

                    <CustomButton title="Complete Ride" onPress={completeRide} variant="success" fullWidth style={{ marginTop: 'auto' }} />
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Rides</Text>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                {['incoming', 'history'].map((tab) => (
                    <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && styles.tabActive]} onPress={() => setActiveTab(tab)}>
                        <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                            {tab === 'incoming' ? 'Incoming' : 'History'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={activeTab === 'incoming' ? MOCK_RIDES : MOCK_HISTORY}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => <RideCard ride={item} isHistory={activeTab === 'history'} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Icon name="car-off" size={64} color={colors.textMuted} />
                        <Text style={styles.emptyText}>No rides available</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerTitle: { ...typography.h2, color: colors.text },
    inJobBadge: { backgroundColor: colors.inJob, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.full },
    inJobText: { ...typography.caption, fontWeight: '700', color: colors.textOnDark },
    tabs: { flexDirection: 'row', backgroundColor: colors.background, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
    tab: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
    tabActive: { borderBottomColor: colors.primary },
    tabText: { ...typography.body, color: colors.textMuted },
    tabTextActive: { color: colors.primary, fontWeight: '600' },
    listContent: { padding: spacing.lg },
    rideCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.md, ...shadows.sm },
    historyCard: { opacity: 0.8 },
    rideHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
    rideId: { ...typography.caption, color: colors.textMuted },
    fareText: { ...typography.h3, color: colors.success },
    routeContainer: { marginBottom: spacing.md },
    routeItem: { flexDirection: 'row', alignItems: 'center' },
    routeText: { ...typography.body, color: colors.text, marginLeft: spacing.sm },
    routeLine: { width: 2, height: 20, backgroundColor: colors.border, marginLeft: 4, marginVertical: 4 },
    rideFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    detailRow: { flexDirection: 'row', alignItems: 'center' },
    detailText: { ...typography.caption, color: colors.textMuted, marginLeft: 4 },
    dateText: { ...typography.caption, color: colors.textMuted },
    fareTextSmall: { ...typography.body, fontWeight: '600', color: colors.text },
    acceptButton: { backgroundColor: colors.success, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: borderRadius.lg },
    acceptButtonText: { ...typography.button, color: colors.textOnSuccess },
    emptyContainer: { alignItems: 'center', paddingVertical: spacing.xxl * 2 },
    emptyText: { ...typography.body, color: colors.textMuted, marginTop: spacing.md },
    activeRideContent: { flex: 1, padding: spacing.lg },
    activeRideCard: { borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg },
    activeRideLabel: { ...typography.caption, color: colors.textOnInfo, opacity: 0.8 },
    activeRideLocation: { ...typography.body, fontWeight: '600', color: colors.textOnInfo, marginBottom: spacing.sm },
    activeRouteLine: { width: 2, height: 30, backgroundColor: 'rgba(255,255,255,0.3)', marginLeft: 4, marginVertical: spacing.xs },
    waitingButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: spacing.lg, backgroundColor: colors.waiting + '20', borderRadius: borderRadius.xl, borderWidth: 2, borderColor: colors.waiting, marginBottom: spacing.lg },
    waitingButtonActive: { backgroundColor: colors.waiting, borderColor: colors.waiting },
    waitingText: { ...typography.body, fontWeight: '600', color: colors.waiting, marginLeft: spacing.sm },
    waitingTextActive: { color: colors.textOnDark },
    activeActions: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.lg },
    navigationButton: { alignItems: 'center', padding: spacing.md, backgroundColor: colors.info + '15', borderRadius: borderRadius.xl, width: '45%' },
    callButton: { alignItems: 'center', padding: spacing.md, backgroundColor: colors.success + '15', borderRadius: borderRadius.xl, width: '45%' },
    navButtonText: { ...typography.caption, color: colors.info, marginTop: 4 },
    callButtonText: { ...typography.caption, color: colors.success, marginTop: 4 },
});

export default RidesScreen;
