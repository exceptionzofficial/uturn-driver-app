import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const PLANS = [
    { id: 'basic', name: 'Basic', price: 299, features: ['20 rides/month', 'Basic support', 'Standard commission'] },
    { id: 'pro', name: 'Pro', price: 599, popular: true, features: ['Unlimited rides', 'Priority support', 'Lower commission', 'Profile boost'] },
];

const SubscriptionScreen = ({ navigation }) => {
    const [selectedPlan, setSelectedPlan] = useState('pro');
    const [loading, setLoading] = useState(false);

    const handleSubscribe = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigation.goBack();
        }, 1000);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Subscription</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Choose Your Plan</Text>
                <Text style={styles.subtitle}>Subscribe to receive ride requests</Text>

                {PLANS.map((plan) => (
                    <TouchableOpacity key={plan.id} style={[styles.planCard, selectedPlan === plan.id && styles.planCardActive]} onPress={() => setSelectedPlan(plan.id)}>
                        {plan.popular && <View style={styles.popularBadge}><Text style={styles.popularText}>POPULAR</Text></View>}
                        <View style={styles.planHeader}>
                            <Text style={styles.planName}>{plan.name}</Text>
                            <View style={styles.priceRow}>
                                <Text style={styles.priceAmount}>₹{plan.price}</Text>
                                <Text style={styles.pricePeriod}>/month</Text>
                            </View>
                        </View>
                        {plan.features.map((feature, i) => (
                            <View key={i} style={styles.featureRow}>
                                <Icon name="check-circle" size={16} color={selectedPlan === plan.id ? colors.success : colors.textMuted} />
                                <Text style={styles.featureText}>{feature}</Text>
                            </View>
                        ))}
                        <View style={[styles.radioOuter, selectedPlan === plan.id && styles.radioOuterActive]}>
                            {selectedPlan === plan.id && <View style={styles.radioInner} />}
                        </View>
                    </TouchableOpacity>
                ))}

                <CustomButton title={`Subscribe for ₹${PLANS.find(p => p.id === selectedPlan)?.price}/month`} onPress={handleSubscribe} loading={loading} fullWidth style={{ marginTop: spacing.lg }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerTitle: { ...typography.h3, color: colors.text },
    scrollContent: { padding: spacing.lg },
    title: { ...typography.h2, color: colors.text, textAlign: 'center' },
    subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.xl },
    planCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 2, borderColor: colors.border, position: 'relative', ...shadows.sm },
    planCardActive: { borderColor: colors.primary },
    popularBadge: { position: 'absolute', top: -10, right: 16, backgroundColor: colors.secondary, paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: borderRadius.full },
    popularText: { ...typography.caption, fontWeight: '700', color: colors.textOnDark, fontSize: 10 },
    planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
    planName: { ...typography.h3, color: colors.text },
    priceRow: { flexDirection: 'row', alignItems: 'baseline' },
    priceAmount: { ...typography.h2, color: colors.primary },
    pricePeriod: { ...typography.caption, color: colors.textMuted },
    featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
    featureText: { ...typography.body, color: colors.textLight, marginLeft: spacing.sm },
    radioOuter: { position: 'absolute', top: spacing.lg, right: spacing.lg, width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.border, justifyContent: 'center', alignItems: 'center' },
    radioOuterActive: { borderColor: colors.primary },
    radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.primary },
});

export default SubscriptionScreen;
