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
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { useApp } from "@/context/AppContext";
import { getDailyContent } from "@/data/content";
import { useColors } from "@/hooks/useColors";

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
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = today.toLocaleDateString("en-US", { month: "long", day: "numeric" });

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

        {todayReset?.actionCompleted && (
          <View style={[styles.completedBanner, { backgroundColor: colors.primary + "18", borderColor: colors.primary + "33" }]}>
            <Feather name="check-circle" size={16} color={colors.primary} />
            <Muted style={{ color: colors.primary }}>Reset complete for today</Muted>
          </View>
        )}

        <Card style={styles.titleCard}>
          <Subheading style={{ marginBottom: 6 }}>Today's focus</Subheading>
          <Heading>{daily.title}</Heading>
        </Card>

        <Card style={styles.contentCard}>
          <SectionLabel text="Truth" />
          <Body style={[styles.contentText, { color: colors.foreground }]}>
            {daily.truth}
          </Body>
        </Card>

        <Card style={styles.contentCard}>
          <SectionLabel text="Reframe" />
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
          <SectionLabel text="Your Next Step" />
          <Body style={[styles.actionText, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
            {daily.action}
          </Body>
          <PrimaryButton
            title={todayReset?.actionCompleted ? "Done for Today" : "Mark Complete"}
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
            style={[styles.journalLink, { borderColor: colors.border }]}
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
  titleCard: {
    paddingVertical: 20,
  },
  contentCard: {
    gap: 4,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
  },
  actionCard: {
    gap: 8,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 12,
  },
  completeButton: {
    width: "100%",
  },
  journalLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    borderTopWidth: 1,
    paddingTop: 12,
  },
});
