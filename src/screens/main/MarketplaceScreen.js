import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomButton from '../../components/CustomButton';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme/theme';

const MOCK_LISTINGS = [
    { id: 'V001', make: 'Maruti', model: 'Swift Dzire', year: 2019, kmDriven: 45000, price: 550000, description: 'Well maintained, single owner, all documents clear. Good for Ola/Uber.', postedBy: 'Kumar', date: '2 days ago' },
    { id: 'V002', make: 'Toyota', model: 'Innova Crysta', year: 2020, kmDriven: 62000, price: 1800000, description: 'Excellent condition. Running with tourist permit. All insurance paid.', postedBy: 'Rajan', date: '5 days ago' },
    { id: 'V003', make: 'Hyundai', model: 'Xcent', year: 2018, kmDriven: 78000, price: 380000, description: 'CNG fitted. Low maintenance. Ideal for city rides.', postedBy: 'Senthil', date: '1 week ago' },
];

const MarketplaceScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredListings = MOCK_LISTINGS.filter(v =>
        v.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.model.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const ListingCard = ({ item }) => (
        <View style={styles.listingCard}>
            <View style={styles.listingHeader}>
                <Text style={styles.vehicleName}>{item.make} {item.model}</Text>
                <Text style={styles.priceText}>₹{(item.price / 100000).toFixed(1)}L</Text>
            </View>
            <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                    <Icon name="calendar" size={14} color={colors.textMuted} />
                    <Text style={styles.detailText}>{item.year}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Icon name="speedometer" size={14} color={colors.textMuted} />
                    <Text style={styles.detailText}>{(item.kmDriven / 1000).toFixed(0)}K km</Text>
                </View>
            </View>
            <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
            <View style={styles.listingFooter}>
                <View style={styles.postedBy}>
                    <Icon name="account" size={14} color={colors.textMuted} />
                    <Text style={styles.postedByText}>{item.postedBy} • {item.date}</Text>
                </View>
                <TouchableOpacity style={styles.contactButton}>
                    <Icon name="message" size={16} color={colors.info} />
                    <Text style={styles.contactText}>Contact</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Marketplace</Text>
                <TouchableOpacity style={styles.postButton} onPress={() => navigation.navigate('PostVehicle')}>
                    <Icon name="plus" size={20} color={colors.textOnPrimary} />
                    <Text style={styles.postButtonText}>Sell</Text>
                </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <Icon name="magnify" size={20} color={colors.textMuted} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search vehicles..."
                    placeholderTextColor={colors.textMuted}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <View style={styles.infoBar}>
                <Icon name="information" size={16} color={colors.info} />
                <Text style={styles.infoText}>Text-only listings. Contact seller for photos.</Text>
            </View>

            <FlatList
                data={filteredListings}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => <ListingCard item={item} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Icon name="car-off" size={64} color={colors.textMuted} />
                        <Text style={styles.emptyText}>No vehicles found</Text>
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
    postButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.lg },
    postButtonText: { ...typography.bodySmall, color: colors.textOnPrimary, fontWeight: '600', marginLeft: 4 },
    searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, marginHorizontal: spacing.lg, marginVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: borderRadius.lg, borderWidth: 1, borderColor: colors.border },
    searchInput: { flex: 1, ...typography.body, color: colors.text, paddingVertical: spacing.sm, marginLeft: spacing.sm },
    infoBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.info + '15', marginHorizontal: spacing.lg, padding: spacing.sm, borderRadius: borderRadius.md, marginBottom: spacing.sm },
    infoText: { ...typography.caption, color: colors.info, marginLeft: spacing.xs },
    listContent: { padding: spacing.lg, paddingTop: spacing.sm },
    listingCard: { backgroundColor: colors.background, borderRadius: borderRadius.xl, padding: spacing.lg, marginBottom: spacing.md, ...shadows.sm },
    listingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
    vehicleName: { ...typography.h3, color: colors.text },
    priceText: { ...typography.h3, color: colors.success },
    detailsRow: { flexDirection: 'row', marginBottom: spacing.sm },
    detailItem: { flexDirection: 'row', alignItems: 'center', marginRight: spacing.lg },
    detailText: { ...typography.caption, color: colors.textMuted, marginLeft: 4 },
    description: { ...typography.body, color: colors.textLight, marginBottom: spacing.md },
    listingFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border },
    postedBy: { flexDirection: 'row', alignItems: 'center' },
    postedByText: { ...typography.caption, color: colors.textMuted, marginLeft: 4 },
    contactButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.info + '15', paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: borderRadius.lg },
    contactText: { ...typography.caption, color: colors.info, fontWeight: '600', marginLeft: 4 },
    emptyContainer: { alignItems: 'center', paddingVertical: spacing.xxl * 2 },
    emptyText: { ...typography.body, color: colors.textMuted, marginTop: spacing.md },
});

export default MarketplaceScreen;
