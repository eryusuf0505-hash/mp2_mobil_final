import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import { ChevronDown, Check } from 'lucide-react-native';
import { Colors } from '../../../constants/theme';
import { ThemedText } from '../../../components/themed-text';

interface DropdownProps {
  data: string[];
  value: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export function Dropdown({ data, value, onSelect, placeholder = 'Seçiniz...', label }: DropdownProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}
      
      <TouchableOpacity 
        style={styles.dropdownButton} 
        onPress={() => setVisible(true)}
      >
        <ThemedText style={[styles.valueText, !value && styles.placeholderText]}>
          {value || placeholder}
        </ThemedText>
        <ChevronDown size={20} color={Colors.dark.icon} />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <ThemedText style={styles.modalTitle}>{placeholder}</ThemedText>
                  <TouchableOpacity onPress={() => setVisible(false)}>
                    <ThemedText style={styles.closeBtn}>Kapat</ThemedText>
                  </TouchableOpacity>
                </View>
                
                <FlatList
                  data={data}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity 
                      style={styles.optionItem}
                      onPress={() => {
                        onSelect(item);
                        setVisible(false);
                      }}
                    >
                      <ThemedText style={[styles.optionText, value === item && styles.optionTextSelected]}>
                        {item}
                      </ThemedText>
                      {value === item && <Check size={20} color={Colors.dark.primary} />}
                    </TouchableOpacity>
                  )}
                  ItemSeparatorComponent={() => <View style={styles.separator} />}
                  showsVerticalScrollIndicator={true}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#FFF',
    marginBottom: 8,
    fontWeight: '600',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.dark.cardBackground,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    minHeight: 50,
  },
  valueText: {
    fontSize: 15,
    color: '#FFF',
  },
  placeholderText: {
    color: Colors.dark.icon,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.dark.cardBackground,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  closeBtn: {
    color: Colors.dark.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  optionText: {
    fontSize: 16,
    color: '#FFF',
  },
  optionTextSelected: {
    color: Colors.dark.primary,
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  }
});
