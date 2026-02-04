import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService, ServiceCategory } from '../services/api.service';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const ServicesScreen = () => {
    const navigation = useNavigation<any>();
    const [categories, setCategories] = useState<ServiceCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchCategories = async () => {
        try {
            const data = await ApiService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            // Fallback
            if (categories.length === 0) {
                setCategories([
                    { id: 1, name: 'edutech', display_name: 'EduTech Systems', description: 'Transforming education through technology.', icon: 'school-outline', order: 1, tagline: 'Learn better' },
                    { id: 2, name: 'commtech', display_name: 'CommTech Systems', description: 'Powerful bulk SMS and communication solutions.', icon: 'chatbubbles-outline', order: 2, tagline: 'Connect faster' },
                    { id: 3, name: 'couriertech', display_name: 'CourierTech Systems', description: 'Smart logistics and tracking platforms.', icon: 'navigate-outline', order: 3, tagline: 'Deliver smarter' },
                ]);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const getCategoryIcon = (name: string) => {
        switch (name) {
            case 'edutech': return 'school-outline';
            case 'commtech': return 'chatbubbles-outline';
            case 'couriertech': return 'bicycle-outline';
            default: return 'layers-outline';
        }
    };

    const renderItem = ({ item, index }: { item: ServiceCategory; index: number }) => (
        <TouchableOpacity
            style={styles.cardContainer}
            onPress={() => navigation.navigate('ServiceDetail', { categoryId: item.id, name: item.name })}
            activeOpacity={0.9}
        >
            <LinearGradient
                colors={[colors.surface, '#F8F9FA']}
                style={styles.card}
            >
                <View style={[styles.iconContainer, { backgroundColor: index === 0 ? '#E3F2FD' : index === 1 ? '#FFF3E0' : '#E8F5E9' }]}>
                    <Ionicons
                        name={getCategoryIcon(item.name) as any}
                        size={36}
                        color={index === 0 ? '#1976D2' : index === 1 ? '#F57C00' : '#388E3C'}
                    />
                </View>
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>{item.display_name}</Text>
                    <Text style={styles.tagline}>{item.tagline}</Text>
                    <Text style={styles.cardDescription}>{item.description}</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={colors.textLight} />
            </LinearGradient>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Our Services</Text>
            </View>
            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchCategories(); }} />}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        ...typography.h1,
        fontSize: 28,
    },
    listContent: {
        padding: 20,
        gap: 16,
    },
    cardContainer: {
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 8,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderRadius: 16,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    tagline: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '600',
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    cardDescription: {
        fontSize: 14,
        color: colors.textLight,
        lineHeight: 20,
    },
});

export default ServicesScreen;
