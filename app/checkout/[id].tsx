import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Modal, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { CreditCard, Apple, Globe, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { GlowBackground } from '../../src/shared/components/GlowBackground';
import { authManager } from '../../src/features/auth/Auth.manager';
import { useEffect } from 'react';

export default function CheckoutScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    checkGuest();
  }, []);

  const checkGuest = async () => {
    const guestStatus = await authManager.isGuest();
    setIsGuest(guestStatus);
  };

  const handlePayment = () => {
    if (isGuest) {
      Alert.alert(
        'Üye Girişi Gerekli',
        'Ödeme yapabilmek için üye girişi yapmanız veya kayıt olmanız gerekmektedir.',
        [
          { text: 'İptal', style: 'cancel' },
          { text: 'Giriş Yap', onPress: () => router.push('/auth/login') }
        ]
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <GlowBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ödeme Yap</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Quick Pay */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>HIZLI ÖDEME</Text>
            <TouchableOpacity style={styles.appleBtn}>
              <Apple size={20} color="#fff" />
              <Text style={styles.appleText}>Apple Pay ile Öde</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.googleBtn}>
              <Globe size={20} color="#000" />
              <Text style={styles.googleText}>Google Pay ile Öde</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>VEYA KART İLE ÖDE</Text>
            <View style={styles.divider} />
          </View>

          {/* Card Form */}
          <BlurView intensity={20} tint="dark" style={styles.cardForm}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>KART SAHİBİ</Text>
              <TextInput style={styles.input} placeholder="Ad Soyad" placeholderTextColor="#94a3b8" />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>KART NUMARASI</Text>
              <View style={styles.inputWithIcon}>
                <CreditCard size={20} color="#3b82f6" />
                <TextInput 
                  style={[styles.input, { flex: 1, marginLeft: 10 }]} 
                  placeholder="0000 0000 0000 0000" 
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>SKT</Text>
                <TextInput style={styles.input} placeholder="AA/YY" placeholderTextColor="#94a3b8" keyboardType="numeric" />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>CVC</Text>
                <TextInput style={styles.input} placeholder="000" placeholderTextColor="#94a3b8" keyboardType="numeric" />
              </View>
            </View>

            <TouchableOpacity style={styles.payBtnContainer} onPress={handlePayment} disabled={loading}>
              <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.payBtn}>
                <Text style={styles.payBtnText}>{loading ? 'İşleniyor...' : 'Ödemeyi Tamamla'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </BlurView>

          <View style={styles.secureInfo}>
            <ShieldCheck size={16} color="#10b981" />
            <Text style={styles.secureText}>256-bit SSL ile güvenli ödeme</Text>
          </View>
        </ScrollView>

        {/* Success Modal */}
        <Modal visible={success} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <BlurView intensity={90} tint="dark" style={styles.successCard}>
              <CheckCircle2 size={80} color="#10b981" />
              <Text style={styles.successTitle}>Ödeme Başarılı!</Text>
              <Text style={styles.successMessage}>Biletiniz başarıyla oluşturuldu. İyi eğlenceler!</Text>
              <TouchableOpacity style={styles.doneBtn} onPress={() => router.replace('/(tabs)' as any)}>
                <Text style={styles.doneBtnText}>Ana Sayfaya Dön</Text>
              </TouchableOpacity>
            </BlurView>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  scroll: {
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 50,
  },
  section: {
    marginBottom: 25,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#3b82f6',
    letterSpacing: 1,
    marginBottom: 15,
  },
  appleBtn: {
    backgroundColor: '#000',
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  appleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  googleBtn: {
    backgroundColor: '#fff',
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  googleText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    gap: 10,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  dividerText: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '800',
  },
  cardForm: {
    borderRadius: 32,
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    color: '#3b82f6',
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    height: 54,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 15,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  row: {
    flexDirection: 'row',
  },
  payBtnContainer: {
    marginTop: 10,
  },
  payBtn: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secureInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  secureText: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  successCard: {
    width: '100%',
    borderRadius: 40,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginTop: 20,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 24,
  },
  doneBtn: {
    marginTop: 30,
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 16,
  },
  doneBtnText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
