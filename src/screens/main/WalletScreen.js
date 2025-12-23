import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const WalletScreen = ({ navigation }) => {
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const walletData = {
        balance: 2500,
        transactions: [
            { id: 1, type: 'credit', amount: 650, description: 'Ride #R003', date: 'Today, 9:30 AM' },
            { id: 2, type: 'debit', amount: 499, description: 'Pro Subscription', date: 'Yesterday' },
            { id: 3, type: 'credit', amount: 550, description: 'Ride #R002', date: 'Yesterday' },
            { id: 4, type: 'debit', amount: 200, description: 'Commission to Vendor', date: '18 Dec' },
        ],
    };

    const quickAmounts = [500, 1000, 2000];

    const handleAddMoney = () => {
        if (!amount || parseFloat(amount) <= 0) {
            Alert.alert('Invalid', 'Enter a valid amount');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', `₹${amount} added!`);
            setAmount('');
        }, 1000);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Wallet</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <LinearGradient colors={[colors.success, colors.successDark]} style={styles.balanceCard}>
                    <Icon name="wallet" size={36} color={colors.textOnSuccess} />
                    <Text style={styles.balanceLabel}>Balance</Text>
                    <Text style={styles.balanceAmount}>₹{walletData.balance.toLocaleString()}</Text>
                </LinearGradient>

                <View style={styles.addSection}>
                    <Text style={styles.sectionTitle}>Add Money</Text>
                    <View style={styles.quickAmounts}>
                        {quickAmounts.map((amt) => (
                            <TouchableOpacity key={amt} style={[styles.quickBtn, amount === String(amt) && styles.quickBtnActive]} onPress={() => setAmount(String(amt))}>
                                <Text style={[styles.quickBtnText, amount === String(amt) && styles.quickBtnTextActive]}>₹{amt}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <View style={styles.amountInput}>
                        <Text style={styles.currencySymbol}>₹</Text>
                        <TextInput style={styles.input} placeholder="Enter amount" value={amount} onChangeText={setAmount} keyboardType="numeric" placeholderTextColor={colors.textMuted} />
                    </View>
                    <CustomButton title="Add Money" onPress={handleAddMoney} loading={loading} fullWidth />
                </View>

                <View style={styles.transactionsSection}>
                    <Text style={styles.sectionTitle}>Transactions</Text>
                    {walletData.transactions.map((txn) => (
                        <View key={txn.id} style={styles.txnItem}>
                            <View style={[styles.txnIcon, { backgroundColor: txn.type === 'credit' ? colors.success + '15' : colors.secondary + '15' }]}>
                                <Icon name={txn.type === 'credit' ? 'arrow-down' : 'arrow-up'} size={18} color={txn.type === 'credit' ? colors.success : colors.secondary} />
                            </View>
                            <View style={styles.txnInfo}>
                                <Text style={styles.txnDesc}>{txn.description}</Text>
                                <Text style={styles.txnDate}>{txn.date}</Text>
                            </View>
                            <Text style={[styles.txnAmount, { color: txn.type === 'credit' ? colors.success : colors.secondary }]}>
                                {txn.type === 'credit' ? '+' : '-'}₹{txn.amount}
                            </Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerTitle: { ...typography.h3, color: colors.text },
    scrollContent: { padding: spacing.lg },
    balanceCard: { borderRadius: borderRadius.xl, padding: spacing.xl, alignItems: 'center', marginBottom: spacing.lg },
    balanceLabel: { ...typography.body, color: colors.textOnSuccess, opacity: 0.9, marginTop: spacing.sm },
    balanceAmount: { fontSize: 36, fontWeight: '700', color: colors.textOnSuccess },
    addSection: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.sm },
    sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
    quickAmounts: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
    quickBtn: { flex: 1, padding: spacing.md, borderRadius: borderRadius.lg, borderWidth: 1, borderColor: colors.border, marginRight: spacing.sm, alignItems: 'center' },
    quickBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    quickBtnText: { ...typography.body, color: colors.text },
    quickBtnTextActive: { color: colors.textOnPrimary, fontWeight: '600' },
    amountInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.lg, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md, marginBottom: spacing.md },
    currencySymbol: { ...typography.h2, color: colors.text },
    input: { flex: 1, ...typography.h3, color: colors.text, paddingVertical: spacing.md, marginLeft: spacing.sm },
    transactionsSection: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, ...shadows.sm },
    txnItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
    txnIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
    txnInfo: { flex: 1, marginLeft: spacing.md },
    txnDesc: { ...typography.body, color: colors.text },
    txnDate: { ...typography.caption, color: colors.textMuted },
    txnAmount: { ...typography.body, fontWeight: '700' },
});

export default WalletScreen;
