import React, { useEffect, useState } from 'react';
import { StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native'; 
import { NoteCard } from '../../src/components/NoteCard';
import { Note } from '../../src/features/notes/types';
import { databaseApi } from '../../src/api/database';
import { useCallback } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { Alert } from 'react-native';
import { TextInput, View } from 'react-native';
import { Search } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Function to refresh list from SQLite
  const loadNotesFromDb = (query: string = '') => {
    if (query.trim().length > 0) {
      const filteredData = databaseApi.searchNotes(query);
      setNotes(filteredData);
    } else {
        const data = databaseApi.getAllNotes();
        setNotes(data);
    }
  };

  // Initial load
  useFocusEffect(
    useCallback(() => {
      loadNotesFromDb(searchQuery);
    }, [searchQuery])
  );

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    loadNotesFromDb(text);
  };

  const addNewNote = () => {
    router.push('/editor');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <Search color="#999" size={20} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notes..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor="#999"
        />
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NoteCard
            title={item.title}
            preview={item.content}
            date={new Date(item.createdAt).toLocaleDateString()}
            searchQuery={searchQuery}
            onPress={() => router.push(`/editor?id=${item.id}`)}
            onLongPress={() => {
              Alert.alert(
                "Delete Note",
                "Confirm deletion?",
                [
                  { text: "Cancel", style: "cancel" },
                  { 
                    text: "Delete", 
                    style: "destructive", 
                    onPress: () => {
                      databaseApi.deleteNote(item.id);
                      loadNotesFromDb(); // Rafraîchit la liste
                    } 
                  }
                ]
              );
           }}
          />
        )}
      />

      <TouchableOpacity 
        style={styles.fab} 
        onPress={addNewNote}
        activeOpacity={0.8}
      >
        <Plus color="white" size={30} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f3f5',
  },
  listContent: {
    padding: 16,
    paddingBottom: 80,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#6200ee',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: '#333',
  },
});