import React from "react";
import { View, StyleSheet } from "react-native";
import { Label } from "@/components/Typography";
import { useColors } from "@/hooks/useColors";

interface SectionLabelProps {
  text: string;
}

export function SectionLabel({ text }: SectionLabelProps) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <View style={[styles.line, { backgroundColor: colors.tealDim }]} />
      <Label>{text}</Label>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  line: {
    width: 3,
    height: 14,
    borderRadius: 2,
  },
});
