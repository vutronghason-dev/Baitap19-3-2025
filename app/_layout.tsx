import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import React, { createContext, useContext, useEffect, useState } from 'react';

// Tạo Context quản lý trạng thái Đăng nhập
const AuthContext = createContext({
  isLoggedIn: false,
  login: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export default function RootLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const segments = useSegments();
  
  // 1. Dùng useRootNavigationState để biết router đã khởi tạo chưa
  const rootNavigationState = useRootNavigationState();
  // 2. Thêm một state riêng để cắm cờ báo hiệu "Navigation đã sẵn sàng"
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  // Effect 1: Chờ đến khi Root Navigation thực sự có key (đã sẵn sàng)
  useEffect(() => {
    if (rootNavigationState?.key) {
      setIsNavigationReady(true);
    }
  }, [rootNavigationState?.key]);

  // Effect 2: Xử lý logic chuyển trang
  useEffect(() => {
    // Nếu chưa sẵn sàng thì tuyệt đối không thực hiện lệnh chuyển hướng
    if (!isNavigationReady) return;

    const inTabsGroup = segments[0] === '(tabs)';
    const inLoginScreen = segments[0] === 'login';

    if (!isLoggedIn && !inLoginScreen) {
      // Dùng setTimeout để đẩy lệnh chuyển trang ra khỏi luồng render hiện tại
      // Đảm bảo Root Layout đã render xong thẻ <Stack>
      setTimeout(() => {
        router.replace('/login');
      }, 0);
    } else if (isLoggedIn && !inTabsGroup) {
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 0);
    }
  }, [isLoggedIn, segments, isNavigationReady]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AuthContext.Provider>
  );
}