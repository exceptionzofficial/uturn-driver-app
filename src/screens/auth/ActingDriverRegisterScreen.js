import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image, Alert, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const VEHICLE_TYPES = ['Sedan', 'SUV', 'Mini', 'Auto', 'Tempo Traveller', 'Bus'];

const ActingDriverRegisterScreen = ({ navigation }) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [formData, setFormData] = useState({
        name: '', phone: '', dob: new Date(1990, 0, 1), aadharNumber: '', licenceNumber: '',
        homeLocation: '', experienceYears: '', preferredVehicles: [],
    });

    const [documents, setDocuments] = useState({ selfie: null, aadhar: null, licence: null });

    const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const toggleVehicleType = (type) => {
        setFormData(prev => ({
            ...prev,
            preferredVehicles: prev.preferredVehicles.includes(type)
                ? prev.preferredVehicles.filter(v => v !== type)
                : [...prev.preferredVehicles, type]
        }));
    };

    const takeSelfie = async () => {
        const result = await launchCamera({ mediaType: 'photo', cameraType: 'front', quality: 0.8 });
        if (result.assets?.[0]) setDocuments(prev => ({ ...prev, selfie: result.assets[0] }));
    };

    const uploadDocument = async (type) => {
        const result = await launchCamera({ mediaType: 'photo', quality: 0.8 });
        if (result.assets?.[0]) setDocuments(prev => ({ ...prev, [type]: result.assets[0] }));
    };

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) updateField('dob', selectedDate);
    };

    const formatDate = (date) => date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    const handleRegister = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', 'Registration submitted! We will verify your documents.', [
                { text: 'OK', onPress: () => navigation.replace('Login') }
            ]);
        }, 1500);
    };

    const DocumentUploadCard = ({ title, type, icon }) => (
        <TouchableOpacity style={styles.docCard} onPress={() => type === 'selfie' ? takeSelfie() : uploadDocument(type)}>
            {documents[type] ? (
                <View style={styles.docUploaded}>
                    <Image source={{ uri: documents[type].uri }} style={styles.docImage} />
                    <TouchableOpacity style={styles.retryButton} onPress={() => type === 'selfie' ? takeSelfie() : uploadDocument(type)}>
                        <Icon name="refresh" size={16} color={colors.textOnDark} />
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.docPlaceholder}>
                    <Icon name={icon} size={32} color={colors.textMuted} />
                    <Text style={styles.docTitle}>{title}</Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : navigation.goBack()}>
                    <Icon name="arrow-left" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Acting Driver Registration</Text>
                <Text style={styles.stepText}>Step {step}/2</Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${(step / 2) * 100}%`, backgroundColor: colors.info }]} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {step === 1 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Personal Details</Text>
                        <View style={styles.infoBanner}>
                            <Icon name="information" size={20} color={colors.info} />
                            <Text style={styles.infoText}>Acting drivers work with rental vehicles or drive for vehicle owners</Text>
                        </View>

                        <CustomInput label="Full Name" placeholder="Enter your full name" value={formData.name} onChangeText={(v) => updateField('name', v)} leftIcon="account" required />
                        <CustomInput label="Phone Number" placeholder="Enter mobile number" value={formData.phone} onChangeText={(v) => updateField('phone', v)} keyboardType="phone-pad" leftIcon="phone" required />

                        <Text style={styles.inputLabel}>Date of Birth *</Text>
                        <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
                            <Icon name="calendar" size={20} color={colors.textMuted} />
                            <Text style={styles.dateText}>{formatDate(formData.dob)}</Text>
                        </TouchableOpacity>

                        <CustomInput label="Home Location" placeholder="Enter your home address" value={formData.homeLocation} onChangeText={(v) => updateField('homeLocation', v)} leftIcon="home" required />
                        <CustomInput label="Years of Experience" placeholder="How many years driving?" value={formData.experienceYears} onChangeText={(v) => updateField('experienceYears', v)} keyboardType="numeric" leftIcon="clock-time-five" required />

                        <Text style={styles.inputLabel}>Preferred Vehicle Types *</Text>
                        <View style={styles.vehicleGrid}>
                            {VEHICLE_TYPES.map((type) => (
                                <TouchableOpacity key={type} style={[styles.vehicleChip, formData.preferredVehicles.includes(type) && styles.vehicleChipActive]} onPress={() => toggleVehicleType(type)}>
                                    <Text style={[styles.vehicleChipText, formData.preferredVehicles.includes(type) && styles.vehicleChipTextActive]}>{type}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {step === 2 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Documents & Verification</Text>

                        <CustomInput label="Aadhar Number" placeholder="Enter 12-digit Aadhar" value={formData.aadharNumber} onChangeText={(v) => updateField('aadharNumber', v)} keyboardType="numeric" maxLength={12} leftIcon="card-account-details" required />
                        <CustomInput label="Driving Licence Number" placeholder="Enter licence number" value={formData.licenceNumber} onChangeText={(v) => updateField('licenceNumber', v)} leftIcon="card-account-details-outline" required />

                        <Text style={styles.docNote}>📸 All documents must be captured using camera</Text>

                        <Text style={styles.docSectionTitle}>Live Selfie (Front Camera)</Text>
                        <DocumentUploadCard title="Take Selfie" type="selfie" icon="camera" />

                        <Text style={styles.docSectionTitle}>ID Documents</Text>
                        <View style={styles.docsRow}>
                            <DocumentUploadCard title="Aadhar Card" type="aadhar" icon="card-account-details" />
                            <DocumentUploadCard title="Driving Licence" type="licence" icon="card-account-details-outline" />
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Bottom Buttons */}
            <View style={styles.bottomButtons}>
                {step < 2 ? (
                    <CustomButton title="Continue" onPress={() => setStep(step + 1)} fullWidth variant="info" icon="arrow-right" iconPosition="right" />
                ) : (
                    <CustomButton title="Submit Registration" onPress={handleRegister} loading={loading} fullWidth variant="success" />
                )}
            </View>

            {showDatePicker && <DateTimePicker value={formData.dob} mode="date" maximumDate={new Date()} onChange={handleDateChange} />}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingTop: spacing.xl },
    headerTitle: { ...typography.h3, color: colors.text, fontSize: 18 },
    stepText: { ...typography.bodySmall, color: colors.info, fontWeight: '600' },
    progressBar: { height: 4, backgroundColor: colors.border, marginHorizontal: spacing.lg },
    progressFill: { height: '100%' },
    scrollContent: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
    stepContent: {},
    stepTitle: { ...typography.h2, color: colors.text, marginBottom: spacing.lg },
    infoBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.info + '15', padding: spacing.md, borderRadius: borderRadius.md, marginBottom: spacing.lg },
    infoText: { ...typography.bodySmall, color: colors.info, marginLeft: spacing.sm, flex: 1 },
    inputLabel: { ...typography.bodySmall, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
    dateButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md },
    dateText: { ...typography.body, color: colors.text, marginLeft: spacing.sm },
    vehicleGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.md },
    vehicleChip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.full, borderWidth: 1, borderColor: colors.border, marginRight: spacing.sm, marginBottom: spacing.sm },
    vehicleChipActive: { backgroundColor: colors.info, borderColor: colors.info },
    vehicleChipText: { ...typography.bodySmall, color: colors.text },
    vehicleChipTextActive: { color: colors.textOnInfo },
    docNote: { ...typography.bodySmall, color: colors.info, backgroundColor: colors.info + '15', padding: spacing.md, borderRadius: borderRadius.md, marginBottom: spacing.lg },
    docSectionTitle: { ...typography.body, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
    docsRow: { flexDirection: 'row', justifyContent: 'space-between' },
    docCard: { flex: 1, aspectRatio: 1.3, marginRight: spacing.sm, backgroundColor: colors.surface, borderRadius: borderRadius.lg, borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed', overflow: 'hidden', marginBottom: spacing.md },
    docPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.sm },
    docTitle: { ...typography.caption, color: colors.text, fontWeight: '600', marginTop: spacing.xs, textAlign: 'center' },
    docUploaded: { flex: 1, position: 'relative' },
    docImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    retryButton: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.info, justifyContent: 'center', alignItems: 'center' },
    bottomButtons: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border },
});

export default ActingDriverRegisterScreen;
