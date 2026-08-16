import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../constants/theme';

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
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  label: { color: colors.plum, fontSize: 13, fontWeight: '900', letterSpacing: 1.4 },
  detail: { color: colors.plum, fontSize: 16, lineHeight: 23, fontWeight: '600' },
});
