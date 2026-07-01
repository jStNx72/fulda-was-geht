import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';
import { Category } from '@/types/category';

type CategoryFilterBarProps = {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
};

export function CategoryFilterBar({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryFilterBarProps) {
  const { colors, spacing, typography, shadow } = useUiTokens();

  function handlePress(categoryId: string) {
    onSelectCategory(selectedCategoryId === categoryId ? null : categoryId);
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {categories.map((category) => {
        const isSelected = selectedCategoryId === category.id;

        return (
          <Pressable
            key={category.id}
            onPress={() => handlePress(category.id)}
            accessibilityRole="button"
            accessibilityLabel={category.name}
            accessibilityState={{ selected: isSelected }}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: isSelected ? colors.tint : colors.surface,
                opacity: pressed ? 0.92 : 1,
              },
              !isSelected ? shadow('sm') : null,
            ]}>
            <Text style={styles.icon}>{category.icon}</Text>
            <Text
              style={[
                typography.caption,
                { color: isSelected ? '#FFFFFF' : colors.text },
              ]}
              numberOfLines={1}>
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 6,
    maxWidth: 220,
  },
  icon: {
    fontSize: 18,
    lineHeight: 22,
  },
});
