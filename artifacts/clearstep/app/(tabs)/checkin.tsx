import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { Mood, useApp } from "@/context/AppContext";
import { MOOD_CONTENT } from "@/data/content";
import { useColors } from "@/hooks/useColors";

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

export default function CheckInScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { logMood, todayReset } = useApp();
  const [selected, setSelected] = useState<Mood | null>(todayReset?.mood ?? null);
  const [saved, setSaved] = useState(!!todayReset?.mood);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const handleSelect = (mood: Mood) => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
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
  const isPositive = selected && POSITIVE_MOODS.includes(selected);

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
          {MOODS.map((mood) => {
            const isSelected = selected === mood.id;
            const isPos = POSITIVE_MOODS.includes(mood.id);
            return (
              <TouchableOpacity
                key={mood.id}
                onPress={() => handleSelect(mood.id)}
                activeOpacity={0.75}
                style={[
                  styles.moodChip,
                  {
                    borderRadius: colors.radius - 2,
                    borderWidth: 1,
                    borderColor: isSelected
                      ? isPos
                        ? colors.accent
                        : colors.primary
                      : colors.border,
                    backgroundColor: isSelected
                      ? isPos
                        ? colors.accent + "22"
                        : colors.primary + "22"
                      : colors.card,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.moodChipText,
                    {
                      fontFamily: isSelected ? "Inter_600SemiBold" : "Inter_400Regular",
                      color: isSelected
                        ? isPos
                          ? colors.accent
                          : colors.primary
                        : colors.mutedForeground,
                    },
                  ]}
                >
                  {mood.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {content && (
          <View style={styles.response}>
            <Card style={[styles.directCard, { borderColor: isPositive ? colors.accent + "44" : colors.primary + "44" }]}>
              <Body style={[styles.directMessage, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
                {content.message}
              </Body>
            </Card>

            <Card style={styles.contentCard}>
              <SectionLabel text="Reframe" />
              <Body style={{ color: colors.accent }}>{content.reframe}</Body>
            </Card>

            <Card style={[styles.actionCard, { borderColor: colors.primary + "44", backgroundColor: colors.primary + "0A" }]}>
              <SectionLabel text="Next Action" />
              <Body style={{ color: colors.foreground, fontFamily: "Inter_500Medium" }}>{content.nextAction}</Body>
            </Card>

            {!saved ? (
              <PrimaryButton
                title="Log This Check-In"
                onPress={handleSave}
                style={{ width: "100%" }}
              />
            ) : (
              <View style={[styles.savedBanner, { backgroundColor: colors.primary + "18", borderColor: colors.primary + "33" }]}>
                <Muted style={{ color: colors.primary }}>Mood logged</Muted>
              </View>
            )}
          </View>
        )}

        {!selected && (
          <View style={styles.emptyState}>
            <Muted style={{ textAlign: "center" }}>
              Select a mood above to get your instant direction.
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
  },
  moodChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  moodChipText: {
    fontSize: 14,
  },
  response: {
    gap: 12,
  },
  directCard: {
    borderWidth: 1,
  },
  directMessage: {
    fontSize: 18,
    lineHeight: 28,
  },
  contentCard: {
    gap: 4,
  },
  actionCard: {
    gap: 4,
    borderWidth: 1,
  },
  savedBanner: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: "center",
  },
});
