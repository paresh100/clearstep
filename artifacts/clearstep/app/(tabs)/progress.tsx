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
import { Muted, Subheading } from "@/components/Typography";
import { Mood, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

const MOOD_COLORS: Record<string, string> = {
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

const MOOD_ICONS: Record<string, string> = {
  stuck: "⬛",
  stressed: "🔴",
  flat: "⚫",
  angry: "🔥",
  tired: "🌑",
  anxious: "⚡",
  distracted: "💨",
  overwhelmed: "🌊",
  "low confidence": "🔻",
  focused: "🎯",
  strong: "⬆️",
};

interface BigStatProps {
  value: string | number;
  label: string;
  icon: string;
  color: string;
}

function BigStat({ value, label, icon, color }: BigStatProps) {
  const colors = useColors();
  return (
    <View style={[styles.bigStat, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
      <View style={[styles.bigStatIcon, { backgroundColor: color + "22" }]}>
        <Feather name={icon as any} size={18} color={color} />
      </View>
      <Text style={[styles.bigStatValue, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
        {value}
      </Text>
      <Text style={[styles.bigStatLabel, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
        {label}
      </Text>
    </View>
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
    .slice(0, 5);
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
          <BigStat value={progress.currentStreak} label="Day Streak" icon="trending-up" color={colors.primary} />
          <BigStat value={`${completionRate}%`} label="Completion" icon="bar-chart-2" color={colors.accent} />
          <BigStat value={progress.daysUsed} label="Days Used" icon="calendar" color={colors.primary} />
          <BigStat value={progress.actionsCompleted} label="Actions" icon="check-circle" color={colors.accent} />
          <BigStat value={progress.moodsLogged} label="Check-ins" icon="activity" color={colors.primary} />
          <BigStat value={progress.journalEntries} label="Journal" icon="book-open" color={colors.accent} />
        </View>

        <Card style={styles.weekCard}>
          <View style={styles.weekHeader}>
            <Subheading>This Week</Subheading>
            <View style={[styles.weekBadge, { backgroundColor: colors.primary + "18" }]}>
              <Text style={[styles.weekBadgeText, { color: colors.primary, fontFamily: "Inter_600SemiBold" }]}>
                {progress.weeklyDays.filter(Boolean).length}/7
              </Text>
            </View>
          </View>
          <View style={styles.weekGrid}>
            {DAY_LABELS.map((day, i) => {
              const active = progress.weeklyDays[i];
              return (
                <View key={`${day}-${i}`} style={styles.dayItem}>
                  <View
                    style={[
                      styles.dayPill,
                      {
                        backgroundColor: active ? colors.primary : colors.secondary,
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    {active && (
                      <Feather name="check" size={12} color={colors.background} />
                    )}
                  </View>
                  <Text style={[styles.dayLabel, { color: active ? colors.primary : colors.mutedForeground, fontFamily: active ? "Inter_600SemiBold" : "Inter_400Regular" }]}>
                    {day}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card>

        {topMoods.length > 0 && (
          <Card style={styles.moodCard}>
            <Subheading style={{ marginBottom: 16 }}>Mood Patterns</Subheading>
            <View style={styles.moodList}>
              {topMoods.map(({ mood, count }, idx) => {
                const color = MOOD_COLORS[mood] ?? colors.primary;
                const icon = MOOD_ICONS[mood] ?? "•";
                const maxCount = topMoods[0]?.count || 1;
                const pct = Math.min((count / maxCount) * 100, 100);
                return (
                  <View key={mood} style={styles.moodRow}>
                    <View style={styles.moodLeft}>
                      <Text style={styles.moodIcon}>{icon}</Text>
                      <Text style={[styles.moodName, { color: colors.foreground, fontFamily: "Inter_500Medium" }]} numberOfLines={1}>
                        {mood.charAt(0).toUpperCase() + mood.slice(1)}
                      </Text>
                    </View>
                    <View style={[styles.moodBar, { backgroundColor: colors.secondary }]}>
                      <View
                        style={[
                          styles.moodFill,
                          { backgroundColor: color, width: `${pct}%` },
                        ]}
                      />
                    </View>
                    <Text style={[styles.moodCount, { color: color, fontFamily: "Inter_600SemiBold" }]}>
                      {count}x
                    </Text>
                  </View>
                );
              })}
            </View>
          </Card>
        )}

        {progress.daysUsed === 0 && (
          <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
            <View style={[styles.emptyIconWrap, { backgroundColor: colors.primary + "18" }]}>
              <Feather name="bar-chart-2" size={32} color={colors.primary} />
            </View>
            <Subheading style={{ textAlign: "center", marginTop: 16 }}>
              No data yet.
            </Subheading>
            <Muted style={{ textAlign: "center", marginTop: 4 }}>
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
    gap: 14,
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
  bigStat: {
    width: "31%",
    padding: 14,
    alignItems: "flex-start",
    gap: 8,
    borderWidth: 1,
    minWidth: 100,
    flex: 1,
  },
  bigStatIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  bigStatValue: {
    fontSize: 24,
    letterSpacing: -0.5,
    lineHeight: 30,
  },
  bigStatLabel: {
    fontSize: 11,
    marginTop: -2,
  },
  weekCard: {
    paddingVertical: 20,
  },
  weekHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  weekBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  weekBadgeText: {
    fontSize: 13,
  },
  weekGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dayItem: {
    alignItems: "center",
    gap: 8,
  },
  dayPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  dayLabel: {
    fontSize: 12,
  },
  moodCard: {
    paddingVertical: 20,
  },
  moodList: {
    gap: 16,
  },
  moodRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  moodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: 120,
  },
  moodIcon: {
    fontSize: 16,
  },
  moodName: {
    fontSize: 13,
    flex: 1,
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
    fontSize: 13,
  },
  emptyState: {
    paddingVertical: 60,
    paddingHorizontal: 24,
    alignItems: "center",
    borderWidth: 1,
  },
  emptyIconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
  },
});
