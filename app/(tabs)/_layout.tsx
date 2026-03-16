import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#5c45fd',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          paddingTop: 5,
        },
      }}>
      
      {/* Tab Home chính */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} size={22} color={color} />
          ),
        }}
      />

      {/* Màn hình Cart ẩn - Dùng để hiển thị khi click vào Burger */}
      {/* href: null giúp màn hình này không hiện icon dưới Tabbar */}
      <Tabs.Screen
        name="cart"
        options={{
          href: null, 
          title: 'SHOPPING CART',
        }}
      />

      <Tabs.Screen
        name="order"
        options={{
          title: 'ORDER',
          tabBarLabelStyle: { color: '#888' },
          tabBarIcon: () => (
            <Ionicons name="bag-outline" size={22} color="#888" />
          ),
        }}
        listeners={{
          tabPress: (e) => e.preventDefault(),
        }}
      />

      <Tabs.Screen
        name="inbox"
        options={{
          title: 'INBOX',
          tabBarLabelStyle: { color: '#888' },
          tabBarIcon: () => (
            <Ionicons name="chatbox-ellipses-outline" size={22} color="#888" />
          ),
        }}
        listeners={{
          tabPress: (e) => e.preventDefault(),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'PROFILE',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}