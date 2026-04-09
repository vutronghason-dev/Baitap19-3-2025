import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../_layout';

export default function ProfileScreen() {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      
      {/* PHẦN 1: Header chứa Avatar */}
      <View style={styles.headerSection}>
        <View style={styles.topBar}>
          <TouchableOpacity><Feather name="arrow-left" size={24} color="#000" /></TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 24 }} />
        </View>
        <Image source={require('../../assets/avatar.png')} style={styles.avatarLarge} />
        <Text style={styles.name}>Rakibul Hasan</Text>
        <Text style={styles.email}>rakibhbrand@gmail.com</Text>
      </View>

      {/* PHẦN 2: Thông tin & Button Sign Out */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
           <Text style={styles.infoLabel}>Phone Number</Text>
           <Text style={styles.infoValue}>+880 123 456 789</Text>
        </View>
        <View style={styles.infoCard}>
           <Text style={styles.infoLabel}>Address</Text>
           <Text style={styles.infoValue}>Savar, Dhaka, Bangladesh</Text>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Sign Out</Text>
          <Feather name="log-out" size={18} color="#fff" style={{ marginLeft: 10 }} />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  headerSection: { backgroundColor: '#fff', paddingBottom: 30, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 3 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  avatarLarge: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#5c45fd' },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  email: { color: '#888', marginTop: 5 },
  
  infoSection: { flex: 1, padding: 20, justifyContent: 'space-between' },
  infoCard: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15 },
  infoLabel: { color: '#888', fontSize: 13, marginBottom: 5 },
  infoValue: { fontSize: 16, fontWeight: '600' },
  
  logoutBtn: { flexDirection: 'row', backgroundColor: '#e74c3c', padding: 18, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});