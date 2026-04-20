import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { themeColors } from '../constants/Colors';
import { HighlightedText } from './HighlightedText';

interface NoteCardProps {
  title: string;
  preview: string;
  date: string;
  searchQuery?: string;
  onPress: () => void;
  onLongPress?: () => void;
}

export const NoteCard = ({ title, preview, date, searchQuery = '', onPress, onLongPress }: NoteCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} onLongPress={onLongPress}>
      <HighlightedText 
        text={title} 
        highlight={searchQuery} 
        baseStyle={styles.title} 
      />
      <HighlightedText 
        text={preview} 
        highlight={searchQuery} 
        baseStyle={styles.preview} 
      />
      <Text style={styles.date}>{date}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  preview: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
});