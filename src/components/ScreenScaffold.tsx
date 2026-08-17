import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '../constants/theme';
import { DitheredBackdrop } from './DitheredBackdrop';

type ScreenScaffoldProps = PropsWithChildren<{
  eyebrow: string;
  title: string;
  description: string;
}>;

export function ScreenScaffold({
  eyebrow,
  title,
  description,
  children,
}: ScreenScaffoldProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <DitheredBackdrop />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandRail} accessibilityElementsHidden>
          <View style={styles.railPixel} />
          <Text style={styles.railText}>PHOTO TOURNAMENT</Text>
          <View style={[styles.railPixel, styles.railPixelPink]} />
        </View>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.card}>
          <View style={[styles.corner, styles.cornerTopLeft]} />
          <View style={[styles.corner, styles.cornerTopRight]} />
          <View style={[styles.corner, styles.cornerBottomLeft]} />
          <View style={[styles.corner, styles.cornerBottomRight]} />
          {children}
        </View>
        <Text style={styles.footer}>CAPTURE · COMPARE · KEEP</Text>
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
  brandRail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  railPixel: { width: 9, height: 9, backgroundColor: colors.periwinkle },
  railPixelPink: { backgroundColor: colors.pink },
  railText: {
    color: colors.plum,
    fontFamily: fonts.pixel,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  eyebrow: {
    color: colors.plumMuted,
    fontFamily: fonts.pixel,
    fontSize: 8,
    lineHeight: 15,
    letterSpacing: 0.4,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.plum,
    fontFamily: fonts.pixel,
    fontSize: 25,
    lineHeight: 38,
    letterSpacing: -0.4,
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
    borderWidth: 3,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: colors.periwinkle,
    shadowOffset: { width: 7, height: 7 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  corner: { position: 'absolute', width: 7, height: 7, backgroundColor: colors.pink },
  cornerTopLeft: { top: 5, left: 5 },
  cornerTopRight: { top: 5, right: 5 },
  cornerBottomLeft: { bottom: 5, left: 5 },
  cornerBottomRight: { bottom: 5, right: 5 },
  footer: {
    color: colors.plumMuted,
    fontFamily: fonts.pixel,
    fontSize: 7,
    lineHeight: 14,
    letterSpacing: 0.3,
    textAlign: 'center',
    marginTop: 'auto',
    paddingTop: spacing.xxl,
  },
});
