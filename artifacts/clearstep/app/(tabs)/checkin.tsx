import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "@/components/Card";
import { MoodCard } from "@/components/MoodCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Muted, Subheading } from "@/components/Typography";
import { Mood, useApp } from "@/context/AppContext";
import { MOOD_CONTENT } from "@/data/content";
import { useColors } from "@/hooks/useColors";
import * as Haptics from "expo-haptics";
import { Feather } from "@expo/vector-icons";

const MOODS: { id: Mood; label: string }[] = [
  { id: "stuck", label: "Stuck" },
  { id: "stressed", label: "Stressed" },
  { id: "flat", label: "Flat" },
  { id: "angry", label: "Angry" },
  { id: "tired", label: "Tired" },
  { id: "anxious", label: "Anxious" },
  { id: "distracted", label: "Distracted" },
  { id: "overwhelmed", label: "Overwhelmed" },
  { id: "low confidence", label: "Low Confidence" },
  { id: "focused", label: "Focused" },
  { id: "strong", label: "Strong" },
];

const POSITIVE_MOODS: Mood[] = ["focused", "strong"];

const MOOD_ACCENT: Record<string, string> = {
  stuck: "#6B7280",
  stressed: "#EF4444",
  flat: "#9CA3AF",
  angry: "#F97316",
  tired: "#8B5CF6",
  anxious: "#FBBF24",
  distracted: "#60A5FA",
  overwhelmed: "#3B82F6",
  "low confidence": "#A78BFA",
  focused: "#10B981",
  strong: "#4ECDC4",
};

export default function CheckInScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logMood, todayReset } = useApp();
  const [selected, setSelected] = useState<Mood | null>(todayReset?.mood ?? null);
  const [saved, setSaved] = useState(!!todayReset?.mood);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const handleSelect = (mood: Mood) => {
    setSelected(mood);
    setSaved(false);
  };

  const handleSave = async () => {
    if (!selected) return;
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await logMood(selected);
    setSaved(true);
  };

  const content = selected ? MOOD_CONTENT[selected] : null;
  const isPositive = selected ? POSITIVE_MOODS.includes(selected) : false;
  const accentColor = selected ? MOOD_ACCENT[selected] ?? colors.primary : colors.primary;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Check In
          </Text>
          <Subheading>How are you right now?</Subheading>
        </View>

        <View style={styles.moodGrid}>
          {MOODS.map((mood) => (
            <MoodCard
              key={mood.id}
              mood={mood.id}
              label={mood.label}
              selected={selected === mood.id}
              onSelect={handleSelect}
            />
          ))}
        </View>

        {content && (
          <View style={styles.response}>
            <View style={[styles.responseHeader, { backgroundColor: accentColor + "18", borderColor: accentColor + "44", borderRadius: colors.radius }]}>
              <View style={[styles.responseIconWrap, { backgroundColor: accentColor + "28" }]}>
                <Feather name="message-circle" size={20} color={accentColor} />
              </View>
              <Body style={[styles.directMessage, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
                {content.message}
              </Body>
            </View>

            <Card style={styles.contentCard}>
              <SectionLabel text="Reframe" />
              <Body style={{ color: colors.accent, lineHeight: 26 }}>{content.reframe}</Body>
            </Card>

            <Card style={[styles.actionCard, { borderColor: accentColor + "44", backgroundColor: accentColor + "0A", borderWidth: 1 }]}>
              <SectionLabel text="Next Action" />
              <Body style={{ color: colors.foreground, fontFamily: "Inter_500Medium", lineHeight: 26 }}>{content.nextAction}</Body>
            </Card>

            {!saved ? (
              <PrimaryButton
                title="Log This Check-In"
                onPress={handleSave}
                style={{ width: "100%" }}
              />
            ) : (
              <View style={[styles.savedBanner, { backgroundColor: accentColor + "18", borderColor: accentColor + "44" }]}>
                <Feather name="check-circle" size={16} color={accentColor} />
                <Muted style={{ color: accentColor }}>Mood logged for today</Muted>
              </View>
            )}
          </View>
        )}

        {!selected && (
          <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
            <Feather name="radio" size={32} color={colors.mutedForeground} />
            <Subheading style={{ marginTop: 12, textAlign: "center" }}>
              Pick your current state
            </Subheading>
            <Muted style={{ textAlign: "center", marginTop: 4 }}>
              Get an instant direction, reframe, and action.
            </Muted>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    gap: 16,
  },
  header: {
    gap: 4,
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
  },
  moodGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "space-between",
  },
  response: {
    gap: 12,
  },
  responseHeader: {
    padding: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  responseIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 2,
  },
  directMessage: {
    fontSize: 17,
    lineHeight: 27,
    flex: 1,
  },
  contentCard: {
    gap: 6,
  },
  actionCard: {
    gap: 6,
  },
  savedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  emptyState: {
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: "center",
    borderWidth: 1,
    marginTop: 8,
  },
});
