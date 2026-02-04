import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, RefreshControl, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService } from '../services/api.service';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const PortfolioScreen = () => {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation<any>();

    const fetchProjects = async () => {
        try {
            const data = await ApiService.getProjects();
            setProjects(data);
        } catch (error) {
            console.error('Error fetching projects:', error);
            // Fallback data
            if (projects.length === 0) {
                setProjects([
                    { id: 1, title: 'School Management System', category: 'EduTech', image: null, description: 'A complete LMS for modern schools.' },
                    { id: 2, title: 'Bulk SMS Portal', category: 'CommTech', image: null, description: 'High volume messaging platform.' },
                    { id: 3, title: 'Kouria Logistics', category: 'CourierTech', image: null, description: 'Delivery tracking and management.' },
                ]);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const renderProjectItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.projectCard}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('ProjectDetail', { project: item })}
        >
            <View style={styles.imagePlaceholder}>
                {item.thumbnail ? (
                    <Image source={{ uri: item.thumbnail }} style={styles.projectImage} />
                ) : (
                    <LinearGradient colors={[colors.primary, colors.secondary]} style={styles.placeholderGradient}>
                        <Text style={styles.placeholderText}>{item.category[0]}</Text>
                    </LinearGradient>
                )}
            </View>
            <View style={styles.projectInfo}>
                <Text style={styles.projectCategory}>{item.category.toUpperCase()}</Text>
                <Text style={styles.projectTitle}>{item.title}</Text>
                <Text style={styles.projectDescription} numberOfLines={2}>{item.description}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Our Portfolio</Text>
            </View>
            <FlatList
                data={projects}
                renderItem={renderProjectItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchProjects(); }} />}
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
    },
    headerTitle: {
        ...typography.h1,
        fontSize: 28,
    },
    listContent: {
        padding: 20,
        gap: 20,
    },
    projectCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: 16,
    },
    imagePlaceholder: {
        height: 180,
        width: '100%',
        backgroundColor: '#eee',
    },
    projectImage: {
        width: '100%',
        height: '100%',
    },
    placeholderGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 48,
        color: 'rgba(255,255,255,0.5)',
        fontWeight: 'bold',
    },
    projectInfo: {
        padding: 16,
    },
    projectCategory: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    projectTitle: {
        ...typography.h3,
        marginBottom: 8,
    },
    projectDescription: {
        ...typography.bodySmall,
    },
});

export default PortfolioScreen;
