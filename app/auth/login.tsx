import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { authManager } from '../../src/features/auth/Auth.manager';
import { GlowBackground } from '../../src/shared/components/GlowBackground';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Mail, Lock, LogIn, UserCircle } from 'lucide-react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Tüm alanları doldurun.');
      return;
    }

    setLoading(true);
    try {
      await authManager.login({ email, password });
      router.replace('/(tabs)');
    } catch (error: any) {
      const msg = error.friendlyMessage || 'Giriş yapılamadı. Bilgilerinizi kontrol edin.';
      Alert.alert('Hata', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    await authManager.setGuestSession();
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <GlowBackground />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.logo}>
              <LogIn size={40} color="#fff" />
            </LinearGradient>
          </View>
          <Text style={styles.title}>Giriş Yap</Text>
          <Text style={styles.subtitle}>Platforma erişmek için giriş yapın</Text>
        </View>

        <BlurView intensity={20} tint="light" style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-posta</Text>
            <View style={styles.inputBox}>
              <Mail size={20} color="#94a3b8" />
              <TextInput 
                style={styles.input}
                placeholder="E-posta adresiniz"
                placeholderTextColor="#64748b"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Şifre</Text>
            <View style={styles.inputBox}>
              <Lock size={20} color="#94a3b8" />
              <TextInput 
                style={styles.input}
                placeholder="Şifreniz"
                placeholderTextColor="#64748b"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.buttonContainer} 
            onPress={handleLogin}
            disabled={loading}
          >
            <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.button}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Giriş Yap</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.guestButton} 
            onPress={handleGuestLogin}
          >
            <View style={styles.guestButtonContent}>
              <UserCircle size={20} color="#94a3b8" />
              <Text style={styles.guestButtonText}>Misafir Olarak Devam Et</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.link} 
            onPress={() => router.push('/auth/register')}
          >
            <Text style={styles.linkText}>Hesabınız yok mu? <Text style={styles.linkHighlight}>Kayıt Olun</Text></Text>
          </TouchableOpacity>
        </BlurView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 8,
    fontWeight: '500',
  },
  formCard: {
    padding: 30,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: '#3b82f6',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 56,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#fff',
  },
  buttonContainer: {
    marginTop: 10,
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '500',
  },
  linkHighlight: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  guestButton: {
    marginTop: 15,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  guestButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  guestButtonText: {
    color: '#94a3b8',
    fontSize: 16,
    fontWeight: '600',
  },
});
