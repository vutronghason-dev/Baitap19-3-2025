import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories, products } from '../../app/_data';

// Component dùng chung Header và Flatlist cho 3 phần dưới
const SectionBlock = ({ title, data, renderItem }: any) => (
  <View style={styles.sectionContainer}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
    </View>
    <FlatList 
      data={data} 
      renderItem={renderItem} 
      keyExtractor={(item) => item.id} 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      contentContainerStyle={{ paddingHorizontal: 20 }}
    />
  </View>
);

export default function HomeScreen() {
  const router = useRouter();
  const saleProducts = products.filter(p => p.isSale);

  const renderCategory = ({ item }: any) => (
    <TouchableOpacity style={[styles.categoryBox, { backgroundColor: item.bg }]}>
      <Image source={item.image} style={styles.catImg} resizeMode="contain" />
    </TouchableOpacity>
  );

  const renderProduct = ({ item }: any) => (
    <TouchableOpacity style={styles.itemCard} onPress={() => item.name.toLowerCase() === 'burger' && router.push('/order')}>
      <Image source={item.image} style={styles.itemImg} resizeMode="contain" />
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemPrice}>${item.price}</Text>
    </TouchableOpacity>
  );

  const renderSaleProduct = ({ item }: any) => (
    <TouchableOpacity style={styles.itemCard} onPress={() => item.name.toLowerCase() === 'burger' && router.push('/order')}>
      <View style={styles.saleBadge}><Text style={styles.saleText}>SALE</Text></View>
      <Image source={item.image} style={styles.itemImg} resizeMode="contain" />
      <Text style={styles.itemTitle}>{item.name}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={[styles.itemPrice, { textDecorationLine: 'line-through', color: 'gray', marginRight: 5, fontSize: 12 }]}>${item.price}</Text>
        <Text style={styles.itemPrice}>${item.salePrice}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        
        {/* GROUP 1: Search Bar & Header */}
        <LinearGradient colors={['#fffde7', '#ffffff']} style={styles.headerArea}>
          <View style={styles.header}>
            <Image source={require('../../assets/avatar.png')} style={styles.avatar} />
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Your Location</Text>
              <Text style={styles.locationText}><Ionicons name="location-outline" size={16} color="#5c45fd" /> Savar, Dhaka</Text>
            </View>
          </View>
          <View style={styles.searchContainer}>
            <Feather name="search" size={22} color="#fff" style={{ marginRight: 10 }} />
            <TextInput placeholder="Search your food" placeholderTextColor="#d1c4e9" style={styles.searchInput} />
          </View>
        </LinearGradient>

        {/* GROUP 2: Top Categories (Sử dụng SectionBlock chung) */}
        <SectionBlock title="Top Categories" data={categories} renderItem={renderCategory} />

        {/* GROUP 3: Popular Items (Sử dụng SectionBlock chung) */}
        <SectionBlock title="Popular Items" data={products} renderItem={renderProduct} />

        {/* GROUP 4: Sale-off Items (Sử dụng SectionBlock chung) */}
        <SectionBlock title="Sale-off Items" data={saleProducts} renderItem={renderSaleProduct} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerArea: { paddingHorizontal: 20, paddingBottom: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  locationInfo: { flex: 1, marginLeft: 15 },
  locationLabel: { color: '#888', fontSize: 13 },
  locationText: { fontWeight: 'bold', fontSize: 17 },
  searchContainer: { flexDirection: 'row', backgroundColor: '#5c45fd', borderRadius: 25, marginTop: 20, alignItems: 'center', paddingHorizontal: 15, height: 55 },
  searchInput: { flex: 1, color: '#fff', fontSize: 15 },
  
  // Dùng chung cho SectionBlock
  sectionContainer: { marginTop: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  viewAll: { color: '#5c45fd', fontSize: 14, fontWeight: '600' },
  
  categoryBox: { width: 70, height: 80, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  catImg: { width: 40, height: 40 },
  itemCard: { width: 150, backgroundColor: '#fff', borderRadius: 20, padding: 15, marginRight: 15, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  itemImg: { width: 120, height: 90, borderRadius: 15, marginBottom: 10 },
  itemTitle: { fontWeight: 'bold', fontSize: 14, color: '#000', textAlign: 'center' },
  itemPrice: { color: '#5c45fd', fontWeight: 'bold', marginTop: 5 },
  saleBadge: { position: 'absolute', top: 5, left: 5, backgroundColor: 'red', padding: 4, borderRadius: 5, zIndex: 1 },
  saleText: { color: '#fff', fontSize: 10, fontWeight: 'bold' }
});