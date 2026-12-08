import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet } from 'react-native';
import { X } from 'lucide-react-native';
import { LEGAL_DOCUMENTS, LegalType } from './legalContent';

interface LegalModalProps {
    type: LegalType | null;
    onClose: () => void;
}

export const LegalModal = ({ type, onClose }: LegalModalProps) => {
    const document = type ? LEGAL_DOCUMENTS[type] : null;

    return (
        <Modal visible={document !== null} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>{document?.title}</Text>
                        <TouchableOpacity onPress={onClose}>
                            <X size={20} color="#94A3B8" />
                        </TouchableOpacity>
                    </View>
                    <ScrollView style={styles.modalContent}>
                        <Text style={styles.modalText}>{document?.body}</Text>
                    </ScrollView>
                    <TouchableOpacity style={styles.modalFooter} onPress={onClose}>
                        <Text style={styles.modalFooterText}>확인</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContainer: {
        width: '100%',
        maxWidth: 550,
        maxHeight: '75%',
        backgroundColor: '#0F172A',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#1E293B',
        overflow: 'hidden',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#1E293B',
    },
    modalTitle: {
        color: '#F8FAFC',
        fontSize: 16,
        fontWeight: '700',
    },
    modalContent: {
        padding: 24,
    },
    modalText: {
        color: '#CBD5E1',
        fontSize: 14,
        lineHeight: 22,
        whiteSpace: 'pre-wrap',
    } as any,
    modalFooter: {
        padding: 16,
        backgroundColor: '#1E293B',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#334155',
    },
    modalFooterText: {
        color: '#818CF8',
        fontWeight: '700',
        fontSize: 14,
    }
});
