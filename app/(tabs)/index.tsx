import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  // Hàm xử lý chuyển trang để đảm bảo Home vẫn sáng
  const handleGoToOrder = () => {
    // Điều hướng đến file order.tsx nằm trong cùng group (tabs)
    router.push('/order');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Gradient */}
        <LinearGradient colors={['#fffde7', '#ffffff']} style={styles.headerArea}>
          <View style={styles.header}>
            <Image source={require('../../assets/avatar.png')} style={styles.avatar} />
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Your Location</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="location-outline" size={18} color="#5c45fd" />
                <Text style={styles.locationText}>Savar, Dhaka</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.bellIcon}>
              <Feather name="bell" size={22} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather name="search" size={22} color="#fff" style={styles.searchIcon} />
            <TextInput 
              placeholder="Search your food" 
              placeholderTextColor="#d1c4e9" 
              style={styles.searchInput} 
            />
            <TouchableOpacity style={styles.filterBtn}>
              <Feather name="sliders" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Categories  */}
        <View style={styles.categoriesWrapper}>
          <TouchableOpacity style={[styles.categoryBox, { backgroundColor: '#2ecc71' }]}>
            <Image 
              source={require('../../assets/pizza.png')} 
              style={{ width: 50, height: 50 }} 
              resizeMode="contain"
            /> 
          </TouchableOpacity>

          {/* SỬA TẠI ĐÂY: Click vào Burger chuyển sang Order */}
          <TouchableOpacity 
            style={styles.categoryBox}
            onPress={handleGoToOrder}
          >
            <Image 
              source={require('../../assets/burger.png')} 
              style={{ width: 50, height: 50 }} 
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryBox}>
           <Image 
              source={require('../../assets/drink.png')} 
              style={{ width: 50, height: 50 }} 
              resizeMode="contain"
            /> 
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryBox}>
            <Image 
              source={require('../../assets/rice.png')} 
              style={{ width: 50, height: 50 }} 
              resizeMode="contain"
            /> 
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Image source={require('../../assets/banner3.png')} style={styles.bannerImage} />
        </View>

        {/* Popular Items */}
        <View style={styles.popularSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Items</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.combinedCard} 
            onPress={handleGoToOrder} // SỬA TẠI ĐÂY: Click vào card cũng sang Order
            activeOpacity={0.9}
          >
            <Image 
              source={require('../../assets/banner4.png')} 
              style={styles.combinedImg}
              resizeMode="cover"
            />
            <View style={styles.labelRow}>
               <Text style={styles.popularCardTitle}>BURGER</Text>
               <Text style={styles.popularCardTitle}>PIZZA</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ... (Giữ nguyên phần styles của bạn)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingBottom: 10 }, 
  headerArea: { paddingHorizontal: 20, paddingBottom: 25, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  locationInfo: { flex: 1, marginLeft: 15 },
  locationLabel: { color: '#888', fontSize: 13 },
  locationText: { fontWeight: 'bold', fontSize: 17, marginLeft: 5 },
  bellIcon: { padding: 10, backgroundColor: '#fff', borderRadius: 22, elevation: 3 },
  searchContainer: { 
    flexDirection: 'row', 
    backgroundColor: '#5c45fd', 
    borderRadius: 25, 
    marginTop: 20, 
    alignItems: 'center', 
    paddingHorizontal: 15, 
    height: 55 
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: '#fff', fontSize: 15 },
  filterBtn: { padding: 5, borderLeftWidth: 1, borderColor: '#7b68ee', paddingLeft: 10 },
  categoriesWrapper: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    marginVertical: 20 
  },
  categoryBox: { 
    width: (width - 70) / 4, 
    height: 85, 
    borderRadius: 18, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f5f6fa',
  },
  banner: { marginHorizontal: 20, height: 160, borderRadius: 20, overflow: 'hidden' },
  bannerImage: { width: '100%', height: '100%' },
  popularSection: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' },
  viewAll: { color: '#888', fontSize: 14 },
  combinedCard: {
    width: '100%',
    backgroundColor: '#f5f6fa',
    borderRadius: 25,
    padding: 10,
  },
  combinedImg: {
    width: '100%',
    height: 190,
    borderRadius: 20,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    marginBottom: 5
  },
  popularCardTitle: { 
    fontWeight: 'bold', 
    fontSize: 16,
    color: '#000'
  }
});