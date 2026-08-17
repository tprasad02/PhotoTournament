import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '../constants/theme';

type PlaceholderPanelProps = {
  label: string;
  detail: string;
  tone?: 'lavender' | 'blue' | 'mint' | 'peach';
};

const tones = {
  lavender: colors.lavender,
  blue: colors.blue,
  mint: colors.mint,
  peach: colors.peach,
};

export function PlaceholderPanel({ label, detail, tone = 'lavender' }: PlaceholderPanelProps) {
  return (
    <View style={[styles.panel, { backgroundColor: tones[tone] }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.detail}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 124,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.border,
    padding: spacing.lg,
    justifyContent: 'space-between',
    shadowColor: colors.border,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  label: {
    color: colors.plum,
    fontFamily: fonts.pixel,
    fontSize: 8,
    lineHeight: 15,
    letterSpacing: 0.4,
  },
  detail: { color: colors.plum, fontSize: 16, lineHeight: 23, fontWeight: '600' },
});
