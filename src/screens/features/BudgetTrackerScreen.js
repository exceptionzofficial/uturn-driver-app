import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, TextInput, Modal, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const BudgetTrackerScreen = ({ navigation }) => {
    const [showModal, setShowModal] = useState(false);
    const [entryType, setEntryType] = useState('income');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [customCategory, setCustomCategory] = useState('');

    const [budgetData] = useState({
        totalIncome: 45000,
        totalExpense: 18500,
        entries: [
            { id: 1, type: 'income', category: 'Rides', amount: 12000, date: 'Today' },
            { id: 2, type: 'expense', category: 'Fuel', amount: 3500, date: 'Today' },
            { id: 3, type: 'income', category: 'Tips', amount: 500, date: 'Yesterday' },
            { id: 4, type: 'expense', category: 'Food', amount: 200, date: 'Yesterday' },
            { id: 5, type: 'expense', category: 'EMI', amount: 8000, date: '15 Dec' },
        ],
    });

    const incomeCategories = ['Rides', 'Tips', 'Bonus', 'Other'];
    const expenseCategories = ['Fuel', 'Maintenance', 'Food', 'EMI', 'Insurance', 'Other'];

    const handleAddEntry = () => {
        if (!amount || !category) {
            Alert.alert('Required', 'Please fill amount and category');
            return;
        }
        Alert.alert('Added', `${entryType === 'income' ? '+' : '-'}₹${amount} for ${category}`);
        setShowModal(false);
        setAmount('');
        setCategory('');
        setDescription('');
        setCustomCategory('');
    };

    const balance = budgetData.totalIncome - budgetData.totalExpense;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Budget Tracker</Text>
                <TouchableOpacity onPress={() => setShowModal(true)}>
                    <Icon name="plus-circle" size={28} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Summary Cards */}
                <View style={styles.summaryRow}>
                    <LinearGradient colors={[colors.success, colors.successDark]} style={styles.summaryCard}>
                        <Icon name="arrow-down" size={20} color={colors.textOnSuccess} />
                        <Text style={styles.summaryLabel}>Income</Text>
                        <Text style={styles.summaryAmount}>₹{budgetData.totalIncome.toLocaleString()}</Text>
                    </LinearGradient>
                    <LinearGradient colors={[colors.secondary, colors.secondaryDark]} style={styles.summaryCard}>
                        <Icon name="arrow-up" size={20} color={colors.textOnDark} />
                        <Text style={styles.summaryLabel}>Expense</Text>
                        <Text style={styles.summaryAmount}>₹{budgetData.totalExpense.toLocaleString()}</Text>
                    </LinearGradient>
                </View>

                {/* Balance */}
                <View style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Net Balance (This Month)</Text>
                    <Text style={[styles.balanceAmount, { color: balance >= 0 ? colors.success : colors.secondary }]}>
                        {balance >= 0 ? '+' : ''}₹{balance.toLocaleString()}
                    </Text>
                </View>

                {/* Transactions */}
                <Text style={styles.sectionTitle}>Recent Entries</Text>
                {budgetData.entries.map((entry) => (
                    <View key={entry.id} style={styles.entryItem}>
                        <View style={[styles.entryIcon, { backgroundColor: entry.type === 'income' ? colors.success + '15' : colors.secondary + '15' }]}>
                            <Icon name={entry.type === 'income' ? 'arrow-down' : 'arrow-up'} size={18} color={entry.type === 'income' ? colors.success : colors.secondary} />
                        </View>
                        <View style={styles.entryInfo}>
                            <Text style={styles.entryCategory}>{entry.category}</Text>
                            <Text style={styles.entryDate}>{entry.date}</Text>
                        </View>
                        <Text style={[styles.entryAmount, { color: entry.type === 'income' ? colors.success : colors.secondary }]}>
                            {entry.type === 'income' ? '+' : '-'}₹{entry.amount.toLocaleString()}
                        </Text>
                    </View>
                ))}
            </ScrollView>

            {/* Add Entry Modal */}
            <Modal visible={showModal} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Add Entry</Text>
                            <TouchableOpacity onPress={() => setShowModal(false)}>
                                <Icon name="close" size={24} color={colors.text} />
                            </TouchableOpacity>
                        </View>

                        {/* Type Toggle */}
                        <View style={styles.typeToggle}>
                            <TouchableOpacity style={[styles.typeButton, entryType === 'income' && styles.typeButtonActiveIncome]} onPress={() => setEntryType('income')}>
                                <Text style={[styles.typeText, entryType === 'income' && styles.typeTextActive]}>Income</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.typeButton, entryType === 'expense' && styles.typeButtonActiveExpense]} onPress={() => setEntryType('expense')}>
                                <Text style={[styles.typeText, entryType === 'expense' && styles.typeTextActive]}>Expense</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Amount */}
                        <View style={styles.amountInput}>
                            <Text style={styles.currencySymbol}>₹</Text>
                            <TextInput style={styles.input} placeholder="0" value={amount} onChangeText={setAmount} keyboardType="numeric" placeholderTextColor={colors.textMuted} />
                        </View>

                        {/* Categories */}
                        <Text style={styles.inputLabel}>Category</Text>
                        <View style={styles.categoryGrid}>
                            {(entryType === 'income' ? incomeCategories : expenseCategories).map((cat) => (
                                <TouchableOpacity key={cat} style={[styles.categoryChip, category === cat && styles.categoryChipActive]} onPress={() => setCategory(cat)}>
                                    <Text style={[styles.categoryText, category === cat && styles.categoryTextActive]}>{cat}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Custom Category for "Other" */}
                        {category === 'Other' && (
                            <TextInput style={styles.customInput} placeholder="Enter custom category" value={customCategory} onChangeText={setCustomCategory} placeholderTextColor={colors.textMuted} />
                        )}

                        {/* Description */}
                        <TextInput style={styles.descInput} placeholder="Description (optional)" value={description} onChangeText={setDescription} placeholderTextColor={colors.textMuted} />

                        <CustomButton title="Add Entry" onPress={handleAddEntry} fullWidth variant={entryType === 'income' ? 'success' : 'secondary'} />
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerTitle: { ...typography.h3, color: colors.text },
    scrollContent: { padding: spacing.lg },
    summaryRow: { flexDirection: 'row', marginBottom: spacing.md },
    summaryCard: { flex: 1, padding: spacing.lg, borderRadius: borderRadius.xl, marginRight: spacing.sm, alignItems: 'center' },
    summaryLabel: { ...typography.caption, color: colors.textOnSuccess, opacity: 0.9, marginTop: 4 },
    summaryAmount: { ...typography.h3, color: colors.textOnSuccess },
    balanceCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.lg, alignItems: 'center', ...shadows.sm },
    balanceLabel: { ...typography.bodySmall, color: colors.textMuted },
    balanceAmount: { ...typography.h1 },
    sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
    entryItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, padding: spacing.md, borderRadius: borderRadius.lg, marginBottom: spacing.sm, ...shadows.sm },
    entryIcon: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
    entryInfo: { flex: 1, marginLeft: spacing.md },
    entryCategory: { ...typography.body, color: colors.text },
    entryDate: { ...typography.caption, color: colors.textMuted },
    entryAmount: { ...typography.body, fontWeight: '700' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: spacing.lg, paddingBottom: spacing.xxl },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
    modalTitle: { ...typography.h3, color: colors.text },
    typeToggle: { flexDirection: 'row', marginBottom: spacing.lg },
    typeButton: { flex: 1, padding: spacing.md, alignItems: 'center', borderRadius: borderRadius.lg, backgroundColor: colors.surface },
    typeButtonActiveIncome: { backgroundColor: colors.success },
    typeButtonActiveExpense: { backgroundColor: colors.secondary },
    typeText: { ...typography.body, color: colors.textMuted },
    typeTextActive: { color: colors.textOnDark, fontWeight: '600' },
    amountInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.lg, paddingHorizontal: spacing.md, marginBottom: spacing.md },
    currencySymbol: { ...typography.h1, color: colors.text },
    input: { flex: 1, ...typography.h1, color: colors.text, paddingVertical: spacing.md, marginLeft: spacing.sm },
    inputLabel: { ...typography.bodySmall, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.md },
    categoryChip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.full, borderWidth: 1, borderColor: colors.border, marginRight: spacing.sm, marginBottom: spacing.sm },
    categoryChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    categoryText: { ...typography.bodySmall, color: colors.text },
    categoryTextActive: { color: colors.textOnPrimary, fontWeight: '600' },
    customInput: { ...typography.body, backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.md, marginBottom: spacing.md, color: colors.text },
    descInput: { ...typography.body, backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.md, marginBottom: spacing.lg, color: colors.text },
});

export default BudgetTrackerScreen;
