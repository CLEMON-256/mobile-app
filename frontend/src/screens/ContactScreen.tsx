import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { ApiService } from '../services/api.service';
import { Ionicons } from '@expo/vector-icons';

const ContactScreen = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!formData.name || !formData.email || !formData.message) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        setSubmitting(true);
        try {
            await ApiService.sendMessage(formData);
            Alert.alert('Success', 'Message sent successfully! We will get back to you soon.');
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            Alert.alert('Error', 'Failed to send message. Please try again later.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Contact Us</Text>
                <Text style={styles.headerSubtitle}>We'd love to hear from you</Text>
            </View>

            <View style={styles.contactInfo}>
                <View style={styles.infoItem}>
                    <Ionicons name="call" size={24} color={colors.primary} />
                    <Text style={styles.infoText}>+256 701 618 653</Text>
                </View>
                <View style={styles.infoItem}>
                    <Ionicons name="mail" size={24} color={colors.primary} />
                    <Text style={styles.infoText}>info@inocrate.com</Text>
                </View>
                <View style={styles.infoItem}>
                    <Ionicons name="location" size={24} color={colors.primary} />
                    <Text style={styles.infoText}>Uganda</Text>
                </View>
            </View>

            <View style={styles.formContainer}>
                <Text style={styles.formTitle}>Send a Message</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Your Name"
                    value={formData.name}
                    onChangeText={(text) => setFormData({ ...formData, name: text })}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Email Address"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={formData.email}
                    onChangeText={(text) => setFormData({ ...formData, email: text })}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Phone Number (Optional)"
                    keyboardType="phone-pad"
                    value={formData.phone}
                    onChangeText={(text) => setFormData({ ...formData, phone: text })}
                />

                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Your Message"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    value={formData.message}
                    onChangeText={(text) => setFormData({ ...formData, message: text })}
                />

                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={handleSubmit}
                    disabled={submitting}
                >
                    {submitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitButtonText}>Send Message</Text>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        paddingBottom: 40,
    },
    header: {
        padding: 24,
        paddingTop: 60,
        backgroundColor: colors.surface,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 24,
    },
    headerTitle: {
        ...typography.h1,
        color: colors.primary,
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
        color: colors.textLight,
    },
    contactInfo: {
        paddingHorizontal: 24,
        marginBottom: 24,
        gap: 16,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    infoText: {
        fontSize: 16,
        color: colors.text,
    },
    formContainer: {
        marginHorizontal: 24,
        padding: 24,
        backgroundColor: colors.surface,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    formTitle: {
        ...typography.h2,
        marginBottom: 24,
    },
    input: {
        backgroundColor: colors.background,
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        fontSize: 16,
        color: colors.text,
    },
    textArea: {
        minHeight: 120,
    },
    submitButton: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 50,
        alignItems: 'center',
        marginTop: 8,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ContactScreen;
