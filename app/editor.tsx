import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Check, ChevronLeft, Trash2 } from 'lucide-react-native';
import { databaseApi } from '../src/api/database';
import { Alert } from 'react-native';
import { Text } from 'react-native';
import { Stack } from 'expo-router';

export default function EditorScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (id) {
            const note = databaseApi.getNoteById(id);
            if (note) {
                setTitle(note.title);
                setContent(note.content);
            }
        }
    }, [id]);

    const saveNote = () => {
        const trimmedTitle = title.trim();
        const trimmedContent = content.trim();

        if (trimmedTitle || trimmedContent) {
            if (id) {
                databaseApi.updateNote(id, trimmedTitle || 'Untitled', trimmedContent);
            } else {
                databaseApi.insertNote({
                    id: Date.now().toString(),
                    title: trimmedTitle || 'New Note',
                    content: trimmedContent,
                    createdAt: Date.now(),
                    lastModified: Date.now(),
                });
            }
        }
        router.back(); // Return to home
    };

    const handleDelete = () => {
        if (!id) return;

        Alert.alert(
            "Delete Note",
            "Are you sure you want to delete this note?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: "destructive", 
                    onPress: () => {
                        databaseApi.deleteNote(id);
                        router.back();
                    } 
                }
            ]
        );
    };

  return (
    <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />

        <View style={styles.header}>
            <View style={styles.headerLeft}>
                <TouchableOpacity onPress={() => router.back()}>
                    <ChevronLeft color="#333" size={28} />
                </TouchableOpacity>
            </View>

            <Text style={styles.headerTitle}>Editor</Text>

            <View style={styles.headerRight}>
                {id && (
                    <TouchableOpacity onPress={handleDelete} style={styles.headerIcon}>
                        <Trash2 color="#ef4444" size={24} />
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={saveNote} style={styles.headerIcon}>
                    <Check color="#6200ee" size={28} />
                </TouchableOpacity>
            </View>
        </View>

        <TextInput
            style={styles.titleInput}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
        />

        <TextInput
            style={styles.contentInput}
            placeholder="Start typing..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
        />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee', 
    },
    headerLeft: {
        flex: 1,
        alignItems: 'flex-start',
    },
    headerTitle: {
        flex: 2,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    headerRight: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    headerIcon: {
        marginLeft: 15,
    },
    titleInput: { fontSize: 24, fontWeight: 'bold', paddingHorizontal: 20, marginVertical: 10, color: '#1c1c1c' },
    contentInput: { flex: 1, fontSize: 18, paddingHorizontal: 20, color: '#444', lineHeight: 24 },
});