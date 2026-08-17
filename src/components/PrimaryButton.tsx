import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors, fonts, radius, spacing } from '../constants/theme';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  tone?: 'pink' | 'lavender' | 'yellow' | 'mint';
  style?: ViewStyle;
};

const toneColors = {
  pink: colors.pink,
  lavender: colors.lavender,
  yellow: colors.yellow,
  mint: colors.mint,
};

export function PrimaryButton({ label, onPress, tone = 'pink', style }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: toneColors[tone] },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View pointerEvents="none" style={styles.highlight} />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    shadowColor: colors.border,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  pressed: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
    shadowOffset: { width: 2, height: 2 },
  },
  highlight: {
    position: 'absolute',
    top: 4,
    left: 6,
    right: 6,
    height: 3,
    backgroundColor: colors.white,
    opacity: 0.45,
  },
  label: {
    color: colors.plum,
    fontFamily: fonts.pixel,
    fontSize: 9,
    lineHeight: 16,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
});
