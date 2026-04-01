import React from "react";
import { Text, TextStyle, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";

interface TypographyProps {
  children: React.ReactNode;
  style?: TextStyle;
  numberOfLines?: number;
}

export function Display({ children, style }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      style={[
        styles.display,
        { color: colors.foreground, fontFamily: "Inter_700Bold" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Heading({ children, style }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      style={[
        styles.heading,
        { color: colors.foreground, fontFamily: "Inter_600SemiBold" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Subheading({ children, style }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      style={[
        styles.subheading,
        { color: colors.mutedForeground, fontFamily: "Inter_500Medium" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Label({ children, style }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      style={[
        styles.label,
        { color: colors.primary, fontFamily: "Inter_600SemiBold" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Body({ children, style, numberOfLines }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.body,
        { color: colors.foreground, fontFamily: "Inter_400Regular" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Muted({ children, style, numberOfLines }: TypographyProps) {
  const colors = useColors();
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.muted,
        { color: colors.mutedForeground, fontFamily: "Inter_400Regular" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  display: {
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  subheading: {
    fontSize: 15,
    lineHeight: 22,
  },
  label: {
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
  },
  muted: {
    fontSize: 14,
    lineHeight: 20,
  },
});
