import React, { useEffect, useState } from 'react';
import { MEDIA_URL } from '../config/api';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, RefreshControl, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService, ServiceCategory, Testimonial } from '../services/api.service';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
    const navigation = useNavigation<any>();
    const [categories, setCategories] = useState<ServiceCategory[]>([]);
    const [projects, setProjects] = useState<any[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchCategories = async () => {
        try {
            const [catData, projData, testData] = await Promise.all([
                ApiService.getCategories(),
                ApiService.getFeaturedProjects(),
                ApiService.getTestimonials()
            ]);
            setCategories(catData);
            setProjects(projData);
            setTestimonials(testData);
        } catch (error) {
            console.error('Error fetching data:', error);
            // Fallback for testimonials if empty
            if (testimonials.length === 0) {
                setTestimonials([
                    { id: 1, client_name: 'Sarah Namusoke', company: 'St. Mary\'s Academy', designation: 'Principal', content: 'Inocrate transformed how we manage our school. Highly recommended!', rating: 5, image: null },
                    { id: 2, client_name: 'John Okello', company: 'Swift Delivery Ltd', designation: 'CEO', content: 'The Kouria platform is a game-changer for our logistics business.', rating: 5, image: null }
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

    const onRefresh = () => {
        setRefreshing(true);
        fetchCategories();
    };

    const getCategoryIcon = (name: string) => {
        switch (name) {
            case 'edutech': return 'school-outline';
            case 'commtech': return 'chatbubbles-outline';
            case 'couriertech': return 'bicycle-outline';
            default: return 'layers-outline';
        }
    };

    const renderServiceCard = (item: ServiceCategory, index: number) => (
        <TouchableOpacity
            key={item.id}
            style={styles.cardContainer}
            onPress={() => navigation.navigate('Services', { screen: 'ServiceDetail', params: { categoryId: item.id, name: item.name } })}
            activeOpacity={0.9}
        >
            <LinearGradient
                colors={[colors.surface, '#F0F8FF']}
                style={styles.card}
            >
                <View style={[styles.iconContainer, { backgroundColor: index === 0 ? '#E3F2FD' : index === 1 ? '#FFF3E0' : '#E8F5E9' }]}>
                    <Ionicons
                        name={getCategoryIcon(item.name) as any}
                        size={32}
                        color={index === 0 ? '#1976D2' : index === 1 ? '#F57C00' : '#388E3C'}
                    />
                </View>
                <Text style={styles.cardTitle}>{item.display_name}</Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                    {item.description}
                </Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.learnMore}>Explore</Text>
                    <Ionicons name="arrow-forward" size={16} color={colors.primary} />
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );

    const renderProjectCarouselItem = (item: any) => {
        const imageUrl = item.thumbnail ? (item.thumbnail.startsWith('http') ? item.thumbnail : `${MEDIA_URL}/${item.thumbnail}`) : null;
        return (
            <TouchableOpacity
                key={item.id}
                style={styles.projectCarouselCard}
                onPress={() => navigation.navigate('ProjectDetail', { project: item })}
                activeOpacity={0.9}
            >
                <View style={styles.projectImageContainer}>
                    {imageUrl ? (
                        <Image source={{ uri: imageUrl }} style={styles.projectImage} />
                    ) : (
                        <LinearGradient colors={[colors.primary, colors.secondary]} style={styles.projectPlaceholder}>
                            <Ionicons name="briefcase-outline" size={40} color="rgba(255,255,255,0.4)" />
                        </LinearGradient>
                    )}
                    <View style={styles.projectBadge}>
                        <Text style={styles.projectBadgeText}>{item.category.toUpperCase()}</Text>
                    </View>
                </View>
                <View style={styles.projectInfo}>
                    <Text style={styles.projectTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.projectClient} numberOfLines={1}>{item.client_name}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    const renderTestimonialCard = (item: Testimonial) => {
        const imageUrl = item.image ? (item.image.startsWith('http') ? item.image : `${MEDIA_URL}/${item.image}`) : null;
        return (
            <View key={item.id} style={styles.testimonialCard}>
                <View style={styles.quoteIcon}>
                    <Ionicons name="chatbubble-ellipses-outline" size={24} color="#E0E0E0" />
                </View>
                <Text style={styles.testimonialContent}>"{item.content}"</Text>
                <View style={styles.testimonialFooter}>
                    <View style={styles.clientAvatar}>
                        {imageUrl ? (
                            <Image source={{ uri: imageUrl }} style={styles.avatarImage} />
                        ) : (
                            <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primary }]}>
                                <Text style={styles.avatarLetter}>{item.client_name[0]}</Text>
                            </View>
                        )}
                    </View>
                    <View>
                        <Text style={styles.clientName}>{item.client_name}</Text>
                        <Text style={styles.clientCompany}>{item.company}</Text>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.surface} />}
            >
                {/* Hero Section */}
                <LinearGradient
                    colors={[colors.gradientStart, colors.gradientEnd]}
                    style={styles.heroSection}
                >
                    <View style={styles.heroContent}>
                        <Text style={styles.heroTitle}>Inocrate Digital</Text>
                        <Text style={styles.heroSubtitle}>Technologies Limited</Text>
                        <Text style={styles.heroTagline}>
                            Innovative systems for Education, Communication, and Logistics.
                        </Text>
                        <TouchableOpacity
                            style={styles.ctaButton}
                            onPress={() => navigation.navigate('Contact')}
                        >
                            <Text style={styles.ctaText}>Get Started</Text>
                            <Ionicons name="arrow-forward-circle" size={20} color={colors.primary} style={{ marginLeft: 8 }} />
                        </TouchableOpacity>
                    </View>
                </LinearGradient>

                {/* Services Section */}
                <View style={styles.servicesSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Our Solutions</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Services')}>
                            <Text style={styles.seeAll}>View All</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.cardsGrid}>
                        {Array.isArray(categories) && categories.map((item, index) => renderServiceCard(item, index))}
                    </View>
                </View>

                {/* Featured Projects */}
                {projects.length > 0 && (
                    <View style={styles.projectsSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Success Stories</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Portfolio')}>
                                <Text style={styles.seeAll}>Full Portfolio</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.projectsCarousel}
                            snapToInterval={width * 0.7 + 16}
                            decelerationRate="fast"
                        >
                            {Array.isArray(projects) && projects.map((item) => renderProjectCarouselItem(item))}
                        </ScrollView>
                    </View>
                )}

                {/* Testimonials */}
                {testimonials.length > 0 && (
                    <View style={styles.testimonialsSection}>
                        <Text style={styles.sectionTitle}>What Clients Say</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.testimonialsCarousel}
                        >
                            {Array.isArray(testimonials) && testimonials.map((item) => renderTestimonialCard(item))}
                        </ScrollView>
                    </View>
                )}

                {/* About Preview */}
                <View style={styles.aboutPreview}>
                    <Text style={styles.aboutTitle}>Why Choose Us?</Text>
                    <Text style={styles.aboutText}>
                        We specialize in building secure, scalable systems that drive digital transformation.
                        From managing schools to optimizing deliveries, we have the right tools for you.
                    </Text>
                </View>

                <View style={styles.spacer} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
    },
    heroSection: {
        paddingTop: 80, // Space for status bar
        paddingBottom: 40,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    heroContent: {
        alignItems: 'flex-start',
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 4,
    },
    heroSubtitle: {
        fontSize: 34,
        fontWeight: '800',
        color: colors.surface,
        marginBottom: 16,
    },
    heroTagline: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.85)',
        marginBottom: 24,
        lineHeight: 24,
        maxWidth: '90%',
    },
    ctaButton: {
        backgroundColor: colors.surface,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 50,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    ctaText: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    servicesSection: {
        padding: 20,
        marginTop: 10,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        ...typography.h2,
        color: colors.text,
    },
    seeAll: {
        color: colors.primary,
        fontWeight: '600',
    },
    cardsGrid: {
        gap: 16,
    },
    cardContainer: {
        borderRadius: 16,
        backgroundColor: colors.surface,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 8,
            },
            android: {
                elevation: 3,
            },
            web: {
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }
        }),
    },
    card: {
        padding: 20,
        borderRadius: 16,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
    },
    cardDescription: {
        fontSize: 14,
        color: colors.textLight,
        lineHeight: 20,
        marginBottom: 16,
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    learnMore: {
        color: colors.primary,
        fontWeight: '600',
        fontSize: 14,
        marginRight: 4,
    },
    aboutPreview: {
        margin: 20,
        padding: 24,
        backgroundColor: '#37474F', // Dark Slate
        borderRadius: 20,
    },
    aboutTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ECEFF1',
        marginBottom: 12,
    },
    aboutText: {
        fontSize: 15,
        color: '#B0BEC5',
        lineHeight: 24,
    },
    projectsSection: {
        paddingTop: 10,
        paddingBottom: 20,
    },
    projectsCarousel: {
        paddingLeft: 20,
        paddingRight: 4,
    },
    projectCarouselCard: {
        width: width * 0.7,
        backgroundColor: colors.surface,
        borderRadius: 20,
        marginRight: 16,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 10,
            },
            android: {
                elevation: 5,
            },
            web: {
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            }
        }),
    },
    projectImageContainer: {
        height: 160,
        width: '100%',
    },
    projectImage: {
        width: '100%',
        height: '100%',
    },
    projectPlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    projectBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(255,255,255,0.9)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    projectBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: colors.primary,
    },
    projectInfo: {
        padding: 16,
    },
    projectTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    projectClient: {
        fontSize: 13,
        color: colors.textLight,
    },
    testimonialsSection: {
        padding: 20,
    },
    testimonialsCarousel: {
        paddingTop: 16,
        paddingBottom: 8,
    },
    testimonialCard: {
        width: width * 0.8,
        backgroundColor: '#FFF',
        borderRadius: 24,
        padding: 24,
        marginRight: 16,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 15,
            },
            android: {
                elevation: 2,
            },
            web: {
                boxShadow: '0 2px 15px rgba(0,0,0,0.05)',
            }
        }),
    },
    quoteIcon: {
        marginBottom: 12,
    },
    testimonialContent: {
        fontSize: 16,
        color: '#555',
        lineHeight: 24,
        fontStyle: 'italic',
        marginBottom: 20,
    },
    testimonialFooter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    clientAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        overflow: 'hidden',
        marginRight: 12,
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    avatarPlaceholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarLetter: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
    clientName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: colors.text,
    },
    clientCompany: {
        fontSize: 12,
        color: colors.textLight,
    },
    spacer: {
        height: 40,
    },
});

export default HomeScreen;
