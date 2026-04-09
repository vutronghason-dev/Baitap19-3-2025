import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomTextInput from '../components/CustomTextInput';
import IconButton from '../components/IconButton';
import { useAuth } from './_layout';

export default function LoginScreen() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }
    setError(''); 
    login(); 
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.headerBox}>
            <Text style={styles.title}>Đăng Nhập</Text>
            <Text style={styles.subTitle}>Chào mừng bạn quay trở lại!</Text>
          </View>

          <View style={styles.form}>
            <CustomTextInput label="Email" placeholder="admin@gmail.com" value={email} onChangeText={(t) => {setEmail(t); setError('')}} keyboardType="email-address" />
            <CustomTextInput label="Mật khẩu" placeholder="123456" value={password} onChangeText={(t) => {setPassword(t); setError('')}} isPassword />
            
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <TouchableOpacity onPress={() => router.push('/forgot-password')}>
              <Text style={styles.forgotPass}>Quên mật khẩu?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnLogin} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.btnText}>Đăng Nhập</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Chưa có tài khoản? <Text style={styles.signUpText} onPress={() => router.push('/signup')}>Đăng ký ngay</Text>
          </Text>

          <View style={styles.socialContainer}>
            <View style={styles.line} /><Text style={{ marginHorizontal: 10, color: 'gray' }}>hoặc</Text><View style={styles.line} />
          </View>

          <View style={styles.socialButtons}>
            <IconButton icon="logo-google" color="red" title="Google" />
            <IconButton icon="logo-facebook" color="blue" title="Facebook" />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 25, justifyContent: 'center' },
  headerBox: { backgroundColor: '#fffde7', paddingVertical: 40, alignItems: 'center', borderRadius: 30, marginBottom: 40 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#333' },
  subTitle: { color: 'gray', marginTop: 10, fontSize: 14, textAlign: 'center' },
  form: { marginBottom: 10 },
  errorText: { color: 'red', marginTop: -10, fontSize: 13, fontWeight: '500' },
  forgotPass: { textAlign: 'right', marginTop: 5, color: '#5c45fd', fontWeight: '500' },
  btnLogin: { backgroundColor: '#5c45fd', padding: 18, borderRadius: 30, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  footerText: { textAlign: 'center', marginTop: 25, color: 'gray' },
  signUpText: { color: '#5c45fd', fontWeight: 'bold' },
  socialContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 30 },
  line: { flex: 1, height: 1, backgroundColor: '#eee' },
  socialButtons: { flexDirection: 'row', justifyContent: 'space-between' }
});