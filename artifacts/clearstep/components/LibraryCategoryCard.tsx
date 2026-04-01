import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LibraryCategory } from "@/data/content";
import { useColors } from "@/hooks/useColors";

const CATEGORY_META: Record<string, { icon: string; color: string }> = {
  confidence: { icon: "award", color: "#FBBF24" },
  discipline: { icon: "target", color: "#4ECDC4" },
  focus: { icon: "crosshair", color: "#60A5FA" },
  burnout: { icon: "battery", color: "#F97316" },
  anxiety: { icon: "zap", color: "#A78BFA" },
  "starting-over": { icon: "refresh-cw", color: "#10B981" },
  "hard-decisions": { icon: "git-branch", color: "#EF4444" },
  "letting-go": { icon: "wind", color: "#9CA3AF" },
  "self-respect": { icon: "shield", color: "#C8A96E" },
  heartbreak: { icon: "heart", color: "#F472B6" },
};

interface LibraryCategoryCardProps {
  category: LibraryCategory;
  onPress: () => void;
}

export function LibraryCategoryCard({ category, onPress }: LibraryCategoryCardProps) {
  const colors = useColors();
  const meta = CATEGORY_META[category.id] ?? { icon: "book", color: colors.primary };

  return (
    <TouchableOpacity
      activeOpacity={0.78}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: meta.color + "20" }]}>
        <Feather name={meta.icon as any} size={22} color={meta.color} />
      </View>
      <View style={styles.textArea}>
        <Text style={[styles.title, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
          {category.title}
        </Text>
        <Text style={[styles.desc, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]} numberOfLines={1}>
          {category.description}
        </Text>
      </View>
      <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    gap: 14,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  textArea: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 16,
  },
  desc: {
    fontSize: 13,
    lineHeight: 18,
  },
});
