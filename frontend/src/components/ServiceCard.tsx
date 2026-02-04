import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

interface ServiceCardProps {
    displayName: string;
    description: string;
    iconName: string;
    index: number;
    onPress: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ displayName, description, iconName, index, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.cardContainer}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <LinearGradient
                colors={[colors.surface, '#F0F8FF']}
                style={styles.card}
            >
                <View style={[styles.iconContainer, { backgroundColor: index === 0 ? '#E3F2FD' : index === 1 ? '#FFF3E0' : '#E8F5E9' }]}>
                    <Ionicons
                        name={iconName as any}
                        size={32}
                        color={index === 0 ? '#1976D2' : index === 1 ? '#F57C00' : '#388E3C'}
                    />
                </View>
                <Text style={styles.cardTitle}>{displayName}</Text>
                <Text style={styles.cardDescription} numberOfLines={2}>
                    {description}
                </Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.learnMore}>Explore</Text>
                    <Ionicons name="arrow-forward" size={16} color={colors.primary} />
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        backgroundColor: colors.surface,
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
});

export default ServiceCard;
