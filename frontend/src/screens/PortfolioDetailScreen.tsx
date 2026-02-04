import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { MEDIA_URL } from '../config/api';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const PortfolioDetailScreen = () => {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { project } = route.params || {};

    if (!project) return null;

    const imageUrl = project.thumbnail ? (project.thumbnail.startsWith('http') ? project.thumbnail : `${MEDIA_URL}/${project.thumbnail}`) : null;

    const renderTechBadge = (tech: string, index: number) => (
        <View key={index} style={styles.techBadge}>
            <Text style={styles.techText}>{tech.trim()}</Text>
        </View>
    );

    return (
        <ScrollView style={styles.container} bounces={false}>
            {/* Header / Image Area */}
            <View style={styles.imageContainer}>
                {imageUrl ? (
                    <Image source={{ uri: imageUrl }} style={styles.image} />
                ) : (
                    <LinearGradient colors={[colors.primary, colors.secondary]} style={styles.placeholderGradient}>
                        <Ionicons name="briefcase-outline" size={80} color="rgba(255,255,255,0.3)" />
                    </LinearGradient>
                )}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <Text style={styles.category}>{project.category.toUpperCase()}</Text>
                <Text style={styles.title}>{project.title}</Text>

                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Ionicons name="person-outline" size={18} color={colors.primary} />
                        <Text style={styles.infoLabel}>Client</Text>
                        <Text style={styles.infoValue}>{project.client_name || 'In-House'}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="calendar-outline" size={18} color={colors.primary} />
                        <Text style={styles.infoLabel}>Status</Text>
                        <Text style={styles.infoValue}>Completed</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Overview</Text>
                    <Text style={styles.description}>{project.description}</Text>
                </View>

                {project.technologies && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Technologies Used</Text>
                        <View style={styles.techContainer}>
                            {project.technologies.split(',').map((tech: string, idx: number) => renderTechBadge(tech, idx))}
                        </View>
                    </View>
                )}

                <TouchableOpacity style={styles.visitButton}>
                    <Text style={styles.visitButtonText}>Visit Website</Text>
                    <Ionicons name="open-outline" size={20} color="#FFF" style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            </View>
            <View style={styles.spacer} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    imageContainer: {
        width: width,
        height: 300,
        backgroundColor: colors.surface,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholderGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 24,
        backgroundColor: colors.background,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: -30,
    },
    category: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 1,
        marginBottom: 8,
    },
    title: {
        ...typography.h1,
        fontSize: 28,
        color: colors.text,
        marginBottom: 24,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: 20,
        marginBottom: 32,
    },
    infoItem: {
        flex: 1,
        alignItems: 'center',
    },
    infoLabel: {
        fontSize: 12,
        color: colors.textLight,
        marginTop: 4,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 2,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: 12,
        color: colors.text,
    },
    description: {
        ...typography.body,
        lineHeight: 26,
        color: colors.textLight,
    },
    techContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    techBadge: {
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    techText: {
        fontSize: 12,
        color: '#1976D2',
        fontWeight: '600',
    },
    visitButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    visitButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    spacer: {
        height: 50,
    },
});

export default PortfolioDetailScreen;
