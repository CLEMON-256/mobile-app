import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService, CompanyInfo } from '../services/api.service';
import { LinearGradient } from 'expo-linear-gradient';

const AboutScreen = () => {
    const [info, setInfo] = useState<CompanyInfo | null>(null);

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                const data = await ApiService.companyInfo();
                setInfo(data);
            } catch (error) {
                console.error('Error fetching company info:', error);
            }
        };
        fetchInfo();
    }, []);

    return (
        <ScrollView style={styles.container}>
            {/* Hero Header */}
            <LinearGradient colors={[colors.primary, colors.secondary]} style={styles.hero}>
                <Text style={styles.heroTitle}>About Inocrate</Text>
                <Text style={styles.heroSubtitle}>Driving Digital Transformation</Text>
            </LinearGradient>

            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Who We Are</Text>
                    <Text style={styles.text}>
                        {info?.about_text || 'Inocrate Digital Technologies Limited is a leading provider of innovative systems for education, communication, and logistics sectors.'}
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Our Mission</Text>
                    <Text style={styles.text}>
                        To transform learning experiences and streamline business operations through innovative technology.
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Our Vision</Text>
                    <Text style={styles.text}>
                        To be a trusted leader in technology innovation across education, communication, and logistics sectors.
                    </Text>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.copyright}>© {new Date().getFullYear()} Inocrate Digital Technologies.</Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    hero: {
        padding: 30,
        paddingTop: 60,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    heroTitle: {
        ...typography.h1,
        color: '#fff',
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
    },
    content: {
        padding: 20,
        marginTop: -20,
    },
    card: {
        backgroundColor: colors.surface,
        padding: 24,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    sectionTitle: {
        ...typography.h2,
        color: colors.primary,
        marginBottom: 12,
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        color: colors.text,
    },
    footer: {
        alignItems: 'center',
        padding: 20,
    },
    copyright: {
        color: colors.textLight,
        fontSize: 12,
    },
});

export default AboutScreen;
