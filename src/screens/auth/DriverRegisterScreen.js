import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image, Alert, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera } from 'react-native-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const VEHICLE_TYPES = ['Sedan', 'SUV', 'Mini', 'Auto', 'Tempo Traveller', 'Bus'];

const DriverRegisterScreen = ({ navigation }) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showVehicleDropdown, setShowVehicleDropdown] = useState(false);

    const [formData, setFormData] = useState({
        name: '', phone: '', dob: new Date(1990, 0, 1), aadharNumber: '', licenceNumber: '',
        vehicleNumber: '', vehicleType: '', homeLocation: '',
    });

    const [documents, setDocuments] = useState({
        selfie: null, aadhar: null, licence: null, rcBook: null, insurance: null, fc: null,
    });

    const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const takeSelfie = async () => {
        const result = await launchCamera({ mediaType: 'photo', cameraType: 'front', quality: 0.8 });
        if (result.assets && result.assets[0]) {
            setDocuments(prev => ({ ...prev, selfie: result.assets[0] }));
        }
    };

    const uploadDocument = async (type) => {
        const result = await launchCamera({ mediaType: 'photo', quality: 0.8 });
        if (result.assets && result.assets[0]) {
            setDocuments(prev => ({ ...prev, [type]: result.assets[0] }));
        }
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
                    <Text style={styles.docHint}>{type === 'selfie' ? 'Take Photo' : 'Upload Photo'}</Text>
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
                <Text style={styles.headerTitle}>Driver Registration</Text>
                <Text style={styles.stepText}>Step {step}/3</Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${(step / 3) * 100}%` }]} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {step === 1 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Personal Details</Text>
                        <CustomInput label="Full Name" placeholder="Enter your full name" value={formData.name} onChangeText={(v) => updateField('name', v)} leftIcon="account" required />
                        <CustomInput label="Phone Number" placeholder="Enter mobile number" value={formData.phone} onChangeText={(v) => updateField('phone', v)} keyboardType="phone-pad" leftIcon="phone" required />

                        <Text style={styles.inputLabel}>Date of Birth *</Text>
                        <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
                            <Icon name="calendar" size={20} color={colors.textMuted} />
                            <Text style={styles.dateText}>{formatDate(formData.dob)}</Text>
                        </TouchableOpacity>

                        <CustomInput label="Home Location" placeholder="Enter your home address" value={formData.homeLocation} onChangeText={(v) => updateField('homeLocation', v)} leftIcon="home" required />
                    </View>
                )}

                {step === 2 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Document Details</Text>
                        <CustomInput label="Aadhar Number" placeholder="Enter 12-digit Aadhar" value={formData.aadharNumber} onChangeText={(v) => updateField('aadharNumber', v)} keyboardType="numeric" maxLength={12} leftIcon="card-account-details" required />
                        <CustomInput label="Driving Licence Number" placeholder="Enter licence number" value={formData.licenceNumber} onChangeText={(v) => updateField('licenceNumber', v)} leftIcon="card-account-details-outline" required />
                        <CustomInput label="Vehicle Number" placeholder="TN 01 AB 1234" value={formData.vehicleNumber} onChangeText={(v) => updateField('vehicleNumber', v)} leftIcon="car" required />

                        <Text style={styles.inputLabel}>Vehicle Type *</Text>
                        <TouchableOpacity style={styles.dropdown} onPress={() => setShowVehicleDropdown(!showVehicleDropdown)}>
                            <Text style={formData.vehicleType ? styles.dropdownText : styles.dropdownPlaceholder}>
                                {formData.vehicleType || 'Select vehicle type'}
                            </Text>
                            <Icon name="chevron-down" size={20} color={colors.textMuted} />
                        </TouchableOpacity>
                        {showVehicleDropdown && (
                            <View style={styles.dropdownList}>
                                {VEHICLE_TYPES.map((type) => (
                                    <TouchableOpacity key={type} style={styles.dropdownItem} onPress={() => { updateField('vehicleType', type); setShowVehicleDropdown(false); }}>
                                        <Text style={styles.dropdownItemText}>{type}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                )}

                {step === 3 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Upload Documents</Text>
                        <Text style={styles.docNote}>📸 All documents must be captured using camera</Text>

                        <View style={styles.selfieSection}>
                            <Text style={styles.selfieLabel}>Live Selfie (Front Camera Only)</Text>
                            <DocumentUploadCard title="Take Selfie" type="selfie" icon="camera" />
                        </View>

                        <Text style={styles.docSectionTitle}>Vehicle & ID Documents</Text>
                        <View style={styles.docsGrid}>
                            <DocumentUploadCard title="Aadhar Card" type="aadhar" icon="card-account-details" />
                            <DocumentUploadCard title="Driving Licence" type="licence" icon="card-account-details-outline" />
                            <DocumentUploadCard title="RC Book" type="rcBook" icon="book-open-variant" />
                            <DocumentUploadCard title="Insurance" type="insurance" icon="shield-check" />
                            <DocumentUploadCard title="FC Certificate" type="fc" icon="certificate" />
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Bottom Buttons */}
            <View style={styles.bottomButtons}>
                {step < 3 ? (
                    <CustomButton title="Continue" onPress={() => setStep(step + 1)} fullWidth icon="arrow-right" iconPosition="right" />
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
    headerTitle: { ...typography.h3, color: colors.text },
    stepText: { ...typography.bodySmall, color: colors.info, fontWeight: '600' },
    progressBar: { height: 4, backgroundColor: colors.border, marginHorizontal: spacing.lg },
    progressFill: { height: '100%', backgroundColor: colors.primary },
    scrollContent: { padding: spacing.lg, paddingBottom: spacing.xxl * 2 },
    stepContent: {},
    stepTitle: { ...typography.h2, color: colors.text, marginBottom: spacing.lg },
    inputLabel: { ...typography.bodySmall, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
    dateButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md },
    dateText: { ...typography.body, color: colors.text, marginLeft: spacing.sm },
    dropdown: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.md },
    dropdownText: { ...typography.body, color: colors.text },
    dropdownPlaceholder: { ...typography.body, color: colors.textMuted },
    dropdownList: { backgroundColor: colors.background, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, ...shadows.md },
    dropdownItem: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
    dropdownItemText: { ...typography.body, color: colors.text },
    docNote: { ...typography.bodySmall, color: colors.info, backgroundColor: colors.info + '15', padding: spacing.md, borderRadius: borderRadius.md, marginBottom: spacing.lg },
    selfieSection: { marginBottom: spacing.lg },
    selfieLabel: { ...typography.body, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
    docSectionTitle: { ...typography.body, fontWeight: '600', color: colors.text, marginBottom: spacing.sm, marginTop: spacing.md },
    docsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -spacing.xs },
    docCard: { width: '48%', aspectRatio: 1.3, margin: '1%', backgroundColor: colors.surface, borderRadius: borderRadius.lg, borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed', overflow: 'hidden' },
    docPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.sm },
    docTitle: { ...typography.caption, color: colors.text, fontWeight: '600', marginTop: spacing.xs, textAlign: 'center' },
    docHint: { ...typography.caption, color: colors.textMuted, fontSize: 10 },
    docUploaded: { flex: 1, position: 'relative' },
    docImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    retryButton: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: colors.info, justifyContent: 'center', alignItems: 'center' },
    bottomButtons: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border },
});

export default DriverRegisterScreen;
