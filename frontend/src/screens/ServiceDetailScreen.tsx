import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image } from 'react-native';
import { MEDIA_URL } from '../config/api';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService, ServiceCategory, Service } from '../services/api.service';
import { Ionicons } from '@expo/vector-icons';

const ServiceDetailScreen = () => {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { categoryId, name } = route.params || {};

    const [category, setCategory] = useState<ServiceCategory | null>(null);
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (name) {
                    const catData = await ApiService.getCategoryByName(name);
                    setCategory(catData);
                    // In a real app, we'd fetch services for this category specificially
                    // For now getting all services and filtering could be a strategy if needed,
                    // or we rely on the backend to provide services nested in category
                }
            } catch (error) {
                console.error('Error fetching service details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [name]);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Ionicons
                    name="arrow-back"
                    size={24}
                    color={colors.text}
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                />
                <Text style={styles.title}>{category?.display_name || name || 'Service Details'}</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.description}>{category?.description}</Text>
                <Text style={styles.tagline}>{category?.tagline}</Text>

                {category?.services && category.services.length > 0 && (
                    <View style={styles.servicesList}>
                        <Text style={styles.sectionTitle}>Key Offerings</Text>
                        {category.services.map((svc: any) => (
                            <View key={svc.id} style={styles.serviceItem}>
                                <View style={styles.serviceHeader}>
                                    <View style={styles.bullet} />
                                    <Text style={styles.serviceName}>{svc.name}</Text>
                                </View>
                                <Text style={styles.serviceDesc}>{svc.description}</Text>
                                {svc.features && svc.features.length > 0 && (
                                    <View style={styles.featuresList}>
                                        {svc.features.map((feat: any) => (
                                            <View key={feat.id} style={styles.featureChip}>
                                                <Ionicons name="checkmark-circle" size={14} color={colors.primary} />
                                                <Text style={styles.featureText}>{feat.name}</Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                            </View>
                        ))}
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        padding: 20,
        paddingTop: 60,
        backgroundColor: colors.surface,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        marginRight: 16,
    },
    title: {
        ...typography.h2,
        color: colors.text,
    },
    content: {
        padding: 20,
    },
    description: {
        fontSize: 16,
        color: colors.text,
        lineHeight: 24,
        marginBottom: 12,
    },
    tagline: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 24,
        fontStyle: 'italic',
    },
    section: {
        marginTop: 20,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: 16,
        color: colors.text,
    },
    servicesList: {
        marginTop: 10,
    },
    serviceItem: {
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    serviceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.secondary,
        marginRight: 10,
    },
    serviceName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    serviceDesc: {
        fontSize: 14,
        color: colors.textLight,
        lineHeight: 20,
        marginBottom: 12,
    },
    featuresList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    featureChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F4F7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    featureText: {
        fontSize: 12,
        color: colors.text,
        marginLeft: 4,
    },
});

export default ServiceDetailScreen;
