import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { colors, spacing, typography, borderRadius } from '../../theme/theme';

const PostVehicleScreen = ({ navigation }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        make: '', model: '', year: '', kmDriven: '', price: '', description: '', contactPreference: 'call',
    });

    const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handlePost = () => {
        if (!formData.make || !formData.model || !formData.price) {
            Alert.alert('Required', 'Please fill Make, Model, and Price');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Posted!', 'Your vehicle listing is now live.', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        }, 1000);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Post Vehicle for Sale</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.infoBar}>
                    <Icon name="information" size={18} color={colors.info} />
                    <Text style={styles.infoText}>Only text descriptions. No photos allowed.</Text>
                </View>

                <CustomInput label="Make" placeholder="e.g., Maruti, Toyota" value={formData.make} onChangeText={(v) => updateField('make', v)} leftIcon="car" required />
                <CustomInput label="Model" placeholder="e.g., Swift Dzire, Innova" value={formData.model} onChangeText={(v) => updateField('model', v)} leftIcon="car-side" required />

                <View style={styles.row}>
                    <View style={styles.halfInput}>
                        <CustomInput label="Year" placeholder="2020" value={formData.year} onChangeText={(v) => updateField('year', v)} keyboardType="numeric" />
                    </View>
                    <View style={styles.halfInput}>
                        <CustomInput label="KM Driven" placeholder="45000" value={formData.kmDriven} onChangeText={(v) => updateField('kmDriven', v)} keyboardType="numeric" />
                    </View>
                </View>

                <CustomInput label="Price (₹)" placeholder="Enter asking price" value={formData.price} onChangeText={(v) => updateField('price', v)} keyboardType="numeric" leftIcon="cash" required />

                <CustomInput label="Description" placeholder="Describe your vehicle condition, features, permit type, etc." value={formData.description} onChangeText={(v) => updateField('description', v)} multiline numberOfLines={4} />

                <Text style={styles.inputLabel}>Contact Preference</Text>
                <View style={styles.contactOptions}>
                    {['call', 'message', 'both'].map((opt) => (
                        <TouchableOpacity key={opt} style={[styles.contactOption, formData.contactPreference === opt && styles.contactOptionActive]} onPress={() => updateField('contactPreference', opt)}>
                            <Icon name={opt === 'call' ? 'phone' : opt === 'message' ? 'message' : 'phone-message'} size={18} color={formData.contactPreference === opt ? colors.textOnPrimary : colors.text} />
                            <Text style={[styles.contactOptionText, formData.contactPreference === opt && styles.contactOptionTextActive]}>
                                {opt.charAt(0).toUpperCase() + opt.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <CustomButton title="Post Listing" onPress={handlePost} loading={loading} fullWidth variant="success" style={{ marginTop: spacing.lg }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.background },
    headerTitle: { ...typography.h3, color: colors.text, fontSize: 18 },
    scrollContent: { padding: spacing.lg },
    infoBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.info + '15', padding: spacing.md, borderRadius: borderRadius.md, marginBottom: spacing.lg },
    infoText: { ...typography.bodySmall, color: colors.info, marginLeft: spacing.sm },
    row: { flexDirection: 'row' },
    halfInput: { flex: 1, marginRight: spacing.sm },
    inputLabel: { ...typography.bodySmall, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
    contactOptions: { flexDirection: 'row', marginBottom: spacing.md },
    contactOption: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: spacing.md, borderRadius: borderRadius.lg, borderWidth: 1, borderColor: colors.border, marginRight: spacing.sm },
    contactOptionActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    contactOptionText: { ...typography.bodySmall, color: colors.text, marginLeft: 4 },
    contactOptionTextActive: { color: colors.textOnPrimary, fontWeight: '600' },
});

export default PostVehicleScreen;
