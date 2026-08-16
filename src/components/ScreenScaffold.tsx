import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, radius, spacing } from '../constants/theme';
import { PixelProgress } from './PixelProgress';

type ScreenScaffoldProps = PropsWithChildren<{
  eyebrow: string;
  title: string;
  description: string;
  showProgress?: boolean;
}>;

export function ScreenScaffold({
  eyebrow,
  title,
  description,
  showProgress = false,
  children,
}: ScreenScaffoldProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.sparkles} accessibilityElementsHidden>
          <Text style={styles.sparkle}>✦</Text>
          <Text style={styles.sparkleSmall}>✦</Text>
        </View>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        {showProgress ? <PixelProgress /> : null}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.card}>{children}</View>
        <Text style={styles.footer}>PHOTO TOURNAMENT · WEEK 1 FOUNDATION</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.cream },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  sparkles: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs, marginBottom: spacing.lg },
  sparkle: { color: colors.pink, fontSize: 24 },
  sparkleSmall: { color: colors.periwinkle, fontSize: 13 },
  eyebrow: {
    color: colors.plumMuted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.plum,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '900',
    letterSpacing: -1,
    marginTop: spacing.sm,
  },
  description: {
    color: colors.plumMuted,
    fontSize: 17,
    lineHeight: 26,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.lavender,
    padding: spacing.lg,
    gap: spacing.md,
  },
  footer: {
    color: colors.plumMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    textAlign: 'center',
    marginTop: 'auto',
    paddingTop: spacing.xxl,
  },
});
