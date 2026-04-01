import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "@/components/Card";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { Mood, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  color: string;
}

function StatCard({ label, value, icon, color }: StatCardProps) {
  const colors = useColors();
  return (
    <Card style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + "22" }]}>
        <Feather name={icon as any} size={20} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
        {value}
      </Text>
      <Muted style={styles.statLabel}>{label}</Muted>
    </Card>
  );
}

function getMoodCounts(moodHistory: { mood: Mood; date: string }[]): { mood: Mood; count: number }[] {
  const counts: Partial<Record<Mood, number>> = {};
  for (const { mood } of moodHistory) {
    counts[mood] = (counts[mood] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([mood, count]) => ({ mood: mood as Mood, count: count! }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
}

export default function ProgressScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { progress } = useApp();

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const topMoods = getMoodCounts(progress.moodHistory);
  const completionRate =
    progress.daysUsed > 0
      ? Math.round((progress.resetCompletions / progress.daysUsed) * 100)
      : 0;

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
          Progress
        </Text>

        <View style={styles.statsGrid}>
          <StatCard
            label="Days Used"
            value={progress.daysUsed}
            icon="calendar"
            color={colors.primary}
          />
          <StatCard
            label="Actions Done"
            value={progress.actionsCompleted}
            icon="check-circle"
            color={colors.accent}
          />
          <StatCard
            label="Current Streak"
            value={`${progress.currentStreak}d`}
            icon="trending-up"
            color={colors.primary}
          />
          <StatCard
            label="Moods Logged"
            value={progress.moodsLogged}
            icon="activity"
            color={colors.accent}
          />
          <StatCard
            label="Journal Entries"
            value={progress.journalEntries}
            icon="book-open"
            color={colors.primary}
          />
          <StatCard
            label="Completion Rate"
            value={`${completionRate}%`}
            icon="bar-chart-2"
            color={colors.accent}
          />
        </View>

        <Card style={styles.weekCard}>
          <Subheading style={{ marginBottom: 16 }}>This Week</Subheading>
          <View style={styles.weekGrid}>
            {DAY_LABELS.map((day, i) => {
              const active = progress.weeklyDays[i];
              return (
                <View key={day} style={styles.dayItem}>
                  <View
                    style={[
                      styles.dayDot,
                      {
                        backgroundColor: active ? colors.primary : colors.secondary,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                  />
                  <Muted style={styles.dayLabel}>{day}</Muted>
                </View>
              );
            })}
          </View>
        </Card>

        {topMoods.length > 0 && (
          <Card style={styles.moodCard}>
            <Subheading style={{ marginBottom: 16 }}>Most Common Moods</Subheading>
            <View style={styles.moodList}>
              {topMoods.map(({ mood, count }, idx) => (
                <View key={mood} style={styles.moodRow}>
                  <View style={styles.moodLeft}>
                    <Text style={[styles.moodRank, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                      {idx + 1}
                    </Text>
                    <Body style={{ textTransform: "capitalize" }}>{mood}</Body>
                  </View>
                  <View style={[styles.moodBar, { backgroundColor: colors.secondary }]}>
                    <View
                      style={[
                        styles.moodFill,
                        {
                          backgroundColor: colors.primary,
                          width: `${Math.min((count / (topMoods[0]?.count || 1)) * 100, 100)}%`,
                        },
                      ]}
                    />
                  </View>
                  <Muted style={styles.moodCount}>{count}x</Muted>
                </View>
              ))}
            </View>
          </Card>
        )}

        {progress.daysUsed === 0 && (
          <View style={styles.emptyState}>
            <Feather name="bar-chart-2" size={36} color={colors.mutedForeground} />
            <Subheading style={{ textAlign: "center", marginTop: 12 }}>
              No data yet.
            </Subheading>
            <Muted style={{ textAlign: "center" }}>
              Complete your first reset to start tracking progress.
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
    gap: 12,
    paddingBottom: 16,
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  statCard: {
    width: "47%",
    alignItems: "flex-start",
    gap: 8,
    padding: 16,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 12,
  },
  weekCard: {
    paddingVertical: 20,
  },
  weekGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dayItem: {
    alignItems: "center",
    gap: 8,
  },
  dayDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  dayLabel: {
    fontSize: 11,
  },
  moodCard: {
    paddingVertical: 20,
  },
  moodList: {
    gap: 14,
  },
  moodRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  moodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: 110,
  },
  moodRank: {
    fontSize: 13,
    width: 16,
  },
  moodBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  moodFill: {
    height: "100%",
    borderRadius: 3,
  },
  moodCount: {
    width: 28,
    textAlign: "right",
    fontSize: 12,
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: "center",
    gap: 6,
  },
});
