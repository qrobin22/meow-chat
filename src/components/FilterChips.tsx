import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  View,
} from 'react-native';

interface FilterChip {
  key: string;
  label: string;
  selected: boolean;
}

interface FilterChipsProps {
  chips: FilterChip[];
  onSelect: (key: string) => void;
}

const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';

export default function FilterChips({ chips, onSelect }: FilterChipsProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {chips.map((chip) => (
          <TouchableOpacity
            key={chip.key}
            style={[styles.chip, chip.selected && styles.chipSelected]}
            onPress={() => onSelect(chip.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.chipText,
                chip.selected && styles.chipTextSelected,
              ]}
            >
              {chip.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  scroll: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  chipSelected: {
    backgroundColor: PRIMARY,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT_SECONDARY,
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
});
