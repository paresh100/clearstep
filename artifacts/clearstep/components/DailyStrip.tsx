import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";

export function DailyStrip() {
  const colors = useColors();
  const { progress, todayReset } = useApp();

  const items = [
    {
      icon: "trending-up" as const,
      value: `${progress.currentStreak}`,
      label: "day streak",
      color: colors.primary,
    },
    {
      icon: "check-circle" as const,
      value: `${progress.actionsCompleted}`,
      label: "actions",
      color: colors.accent,
    },
    {
      icon: "activity" as const,
      value: `${progress.moodsLogged}`,
      label: "check-ins",
      color: colors.primary,
    },
  ];

  return (
    <View style={[styles.strip, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {items.map((item, i) => (
        <React.Fragment key={item.label}>
          {i > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
          <View style={styles.item}>
            <View style={[styles.iconWrap, { backgroundColor: item.color + "1A" }]}>
              <Feather name={item.icon} size={14} color={item.color} />
            </View>
            <View>
              <Text style={[styles.value, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                {item.value}
              </Text>
              <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
                {item.label}
              </Text>
            </View>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: "row",
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: "space-around",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
    justifyContent: "center",
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontSize: 18,
    lineHeight: 22,
  },
  label: {
    fontSize: 11,
    marginTop: 1,
  },
  divider: {
    width: 1,
    marginVertical: 4,
  },
});
