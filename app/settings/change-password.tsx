import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { GlowBackground } from '../../src/shared/components/GlowBackground';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleUpdate = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Hata', 'Yeni şifreler eşleşmiyor.');
      return;
    }
    Alert.alert('Başarılı', 'Şifreniz başarıyla güncellendi.', [{ text: 'Tamam', onPress: () => router.back() }]);
  };

  return (
    <View style={styles.container}>
      <GlowBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Şifre Değiştir</Text>
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.mainIcon}>
              <ShieldCheck size={40} color="#fff" />
            </LinearGradient>
            <Text style={styles.infoText}>Hesabınızın güvenliği için güçlü bir şifre seçtiğinizden emin olun.</Text>
          </View>

          <BlurView intensity={30} tint="light" style={styles.formCard}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eski Şifre</Text>
              <View style={styles.inputBox}>
                <Lock size={18} color="#64748b" />
                <TextInput 
                  style={styles.input} 
                  secureTextEntry 
                  placeholder="••••••••" 
                  value={oldPassword}
                  onChangeText={setOldPassword}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Yeni Şifre</Text>
              <View style={styles.inputBox}>
                <Lock size={18} color="#64748b" />
                <TextInput 
                  style={styles.input} 
                  secureTextEntry 
                  placeholder="••••••••" 
                  value={newPassword}
                  onChangeText={setNewPassword}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Yeni Şifre (Tekrar)</Text>
              <View style={styles.inputBox}>
                <Lock size={18} color="#64748b" />
                <TextInput 
                  style={styles.input} 
                  secureTextEntry 
                  placeholder="••••••••" 
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>

            <TouchableOpacity style={styles.submitContainer} onPress={handleUpdate}>
              <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.submitBtn}>
                <Text style={styles.submitBtnText}>Şifreyi Güncelle</Text>
              </LinearGradient>
            </TouchableOpacity>
          </BlurView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 10,
    gap: 15,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  mainIcon: {
    width: 80,
    height: 80,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#cbd5e1',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  formCard: {
    borderRadius: 40,
    padding: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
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
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#fff',
  },
  submitContainer: {
    marginTop: 10,
  },
  submitBtn: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
