import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface Props {
  text: string;
  highlight: string;
  baseStyle?: object;
}

export const HighlightedText = ({ text, highlight, baseStyle }: Props) => {
  if (!highlight.trim()) {
    return <Text style={baseStyle}>{text}</Text>;
  }

  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));

  return (
    <Text style={baseStyle}>
      {parts.map((part, i) => (
        <Text
          key={i}
          style={
            part.toLowerCase() === highlight.toLowerCase()
              ? styles.highlight 
              : {}               
          }
        >
          {part}
        </Text>
      ))}
    </Text>
  );
};

const styles = StyleSheet.create({
  highlight: {
    backgroundColor: '#ffeb3b', 
    color: '#000',
    fontWeight: 'bold',
  },
});