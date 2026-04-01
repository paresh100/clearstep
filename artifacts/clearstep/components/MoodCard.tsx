import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Mood } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

interface MoodMeta {
  icon: string;
  color: string;
  bg: string;
}

const MOOD_META: Record<Mood, MoodMeta> = {
  stuck: { icon: "⬛", color: "#6B7280", bg: "#6B728018" },
  stressed: { icon: "🔴", color: "#EF4444", bg: "#EF444418" },
  flat: { icon: "⚫", color: "#9CA3AF", bg: "#9CA3AF18" },
  angry: { icon: "🔥", color: "#F97316", bg: "#F9731618" },
  tired: { icon: "🌑", color: "#8B5CF6", bg: "#8B5CF618" },
  anxious: { icon: "⚡", color: "#FBBF24", bg: "#FBBF2418" },
  distracted: { icon: "💨", color: "#60A5FA", bg: "#60A5FA18" },
  overwhelmed: { icon: "🌊", color: "#3B82F6", bg: "#3B82F618" },
  "low confidence": { icon: "🔻", color: "#A78BFA", bg: "#A78BFA18" },
  focused: { icon: "🎯", color: "#10B981", bg: "#10B98118" },
  strong: { icon: "⬆️", color: "#4ECDC4", bg: "#4ECDC418" },
};

interface MoodCardProps {
  mood: Mood;
  label: string;
  selected: boolean;
  onSelect: (mood: Mood) => void;
}

export function MoodCard({ mood, label, selected, onSelect }: MoodCardProps) {
  const colors = useColors();
  const meta = MOOD_META[mood];

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    onSelect(mood);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={handlePress}
      style={[
        styles.card,
        {
          backgroundColor: selected ? meta.bg : colors.card,
          borderColor: selected ? meta.color + "88" : colors.border,
          borderRadius: colors.radius,
        },
      ]}
    >
      <Text style={styles.icon}>{meta.icon}</Text>
      <Text
        style={[
          styles.label,
          {
            color: selected ? meta.color : colors.mutedForeground,
            fontFamily: selected ? "Inter_600SemiBold" : "Inter_400Regular",
          },
        ]}
      >
        {label}
      </Text>
      {selected && (
        <View style={[styles.dot, { backgroundColor: meta.color }]} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    padding: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: {
    fontSize: 20,
  },
  label: {
    fontSize: 14,
    flex: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
