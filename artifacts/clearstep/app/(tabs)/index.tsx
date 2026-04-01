import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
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
import { DailyStrip } from "@/components/DailyStrip";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Muted, Subheading } from "@/components/Typography";
import { useApp } from "@/context/AppContext";
import { getDailyContent } from "@/data/content";
import { useColors } from "@/hooks/useColors";

const FOCUS_ICONS: Record<number, string> = {
  0: "sun",
  1: "target",
  2: "compass",
  3: "anchor",
  4: "shield",
  5: "star",
  6: "zap",
};

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { todayReset, completeAction, markResetViewed } = useApp();
  const router = useRouter();
  const daily = getDailyContent();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  useEffect(() => {
    markResetViewed();
  }, []);

  const handleComplete = async () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await completeAction();
  };

  const today = new Date();
  const dayIndex = today.getDay();
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = today.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const focusIcon = FOCUS_ICONS[dayIndex] ?? "sun";

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.dayLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              {dayName}, {dateStr}
            </Text>
            <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
              Today's Reset
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/reset")}
            style={[styles.emergencyButton, { backgroundColor: colors.destructive + "22", borderColor: colors.destructive + "44" }]}
          >
            <Feather name="zap" size={18} color={colors.destructive} />
          </TouchableOpacity>
        </View>

        <DailyStrip />

        {todayReset?.actionCompleted && (
          <View style={[styles.completedBanner, { backgroundColor: colors.primary + "18", borderColor: colors.primary + "33" }]}>
            <Feather name="check-circle" size={16} color={colors.primary} />
            <Muted style={{ color: colors.primary }}>Reset complete for today — you did the work.</Muted>
          </View>
        )}

        <View style={[styles.focusHero, { backgroundColor: colors.primary + "12", borderColor: colors.primary + "30", borderRadius: colors.radius }]}>
          <View style={[styles.focusIconBox, { backgroundColor: colors.primary + "22" }]}>
            <Feather name={focusIcon as any} size={28} color={colors.primary} />
          </View>
          <View style={styles.focusText}>
            <Text style={[styles.focusLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Today's focus
            </Text>
            <Text style={[styles.focusTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
              {daily.title}
            </Text>
          </View>
        </View>

        <Card style={styles.contentCard}>
          <SectionLabel text="Truth" />
          <Body style={[styles.contentText, { color: colors.foreground }]}>
            {daily.truth}
          </Body>
        </Card>

        <Card style={styles.contentCard}>
          <SectionLabel text="Reframe" />
          <View style={[styles.reframeBar, { backgroundColor: colors.accent + "28" }]} />
          <Body style={[styles.contentText, { color: colors.accent }]}>
            {daily.reframe}
          </Body>
        </Card>

        <Card
          style={[
            styles.actionCard,
            { borderColor: colors.primary + "66", backgroundColor: colors.primary + "0D" },
          ]}
          elevated
        >
          <View style={styles.actionHeader}>
            <View style={[styles.actionIconWrap, { backgroundColor: colors.primary + "22" }]}>
              <Feather name="arrow-right-circle" size={18} color={colors.primary} />
            </View>
            <SectionLabel text="Your Next Step" style={{ marginBottom: 0 }} />
          </View>
          <Body style={[styles.actionText, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
            {daily.action}
          </Body>
          <PrimaryButton
            title={todayReset?.actionCompleted ? "Done for Today ✓" : "Mark Complete"}
            onPress={handleComplete}
            disabled={todayReset?.actionCompleted}
            style={styles.completeButton}
          />
        </Card>

        <Card style={styles.contentCard}>
          <SectionLabel text="Reflect" />
          <Body style={[styles.contentText, { color: colors.mutedForeground }]}>
            {daily.reflect}
          </Body>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/journal")}
            style={[styles.journalLink, { borderColor: colors.border, backgroundColor: colors.secondary }]}
          >
            <Feather name="edit-2" size={14} color={colors.mutedForeground} />
            <Muted>Journal your answer</Muted>
          </TouchableOpacity>
        </Card>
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
    gap: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  dayLabel: {
    fontSize: 13,
    marginBottom: 2,
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
  },
  emergencyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginTop: 8,
  },
  completedBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  focusHero: {
    padding: 18,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  focusIconBox: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  focusText: {
    flex: 1,
    gap: 4,
  },
  focusLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  focusTitle: {
    fontSize: 19,
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  contentCard: {
    gap: 8,
  },
  reframeBar: {
    width: 36,
    height: 3,
    borderRadius: 2,
    marginBottom: 2,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
  },
  actionCard: {
    gap: 10,
    borderWidth: 1,
  },
  actionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  actionIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    fontSize: 16,
    lineHeight: 26,
  },
  completeButton: {
    width: "100%",
  },
  journalLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
});
