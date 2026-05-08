import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  FlatList, 
  TouchableWithoutFeedback 
} from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '../../constants/theme';
import { ChevronDown, Check } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { GradientView } from './GradientView';

interface DropdownSelectorProps {
  label: string;
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
}

export const DropdownSelector: React.FC<DropdownSelectorProps> = ({
  label,
  options,
  selectedOption,
  onSelect,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleSelect = (option: string) => {
    onSelect(option);
    setIsVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        onPress={() => setIsVisible(true)}
        style={styles.trigger}
      >
        <View>
          <ThemedText style={styles.label}>{label}</ThemedText>
          <ThemedText style={styles.selectedValue}>{selectedOption}</ThemedText>
        </View>
        <ChevronDown size={18} color={Colors.dark.primary} />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsVisible(false)}>
          <View style={styles.modalOverlay}>
            <BlurView intensity={20} tint="dark" style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <ThemedText type="subtitle" style={styles.modalTitle}>{label} Seçin</ThemedText>
              </View>
              
              <FlatList
                data={options}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={[
                      styles.optionItem,
                      selectedOption === item && styles.optionItemActive
                    ]}
                    onPress={() => handleSelect(item)}
                  >
                    <ThemedText style={[
                      styles.optionText,
                      selectedOption === item && styles.optionTextActive
                    ]}>
                      {item}
                    </ThemedText>
                    {selectedOption === item && (
                      <GradientView style={styles.checkBadge}>
                        <Check size={12} color="#FFF" />
                      </GradientView>
                    )}
                  </TouchableOpacity>
                )}
                contentContainerStyle={styles.listContent}
              />
            </BlurView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  trigger: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  label: {
    fontSize: 10,
    color: Colors.dark.icon,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  selectedValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxHeight: '60%',
    backgroundColor: Colors.dark.cardBackground,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  modalHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFF',
  },
  listContent: {
    padding: 10,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 4,
  },
  optionItemActive: {
    backgroundColor: 'rgba(127, 0, 255, 0.1)',
  },
  optionText: {
    fontSize: 16,
    color: Colors.dark.icon,
  },
  optionTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  checkBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
