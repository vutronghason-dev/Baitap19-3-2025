import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface Props {
  icon: any;
  color: string;
  title: string;
  onPress?: () => void;
}

export default function IconButton({ icon, color, title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 15, width: '48%', justifyContent: 'center' },
  text: { marginLeft: 10, fontWeight: '500' }
});