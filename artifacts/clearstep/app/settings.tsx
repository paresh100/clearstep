import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Muted, Subheading } from "@/components/Typography";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const APP_VERSION = "1.0.0";

const REMINDER_TIMES = [
  "06:00", "07:00", "08:00", "09:00", "10:00",
  "12:00", "15:00", "18:00", "20:00", "21:00",
];

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${period}`;
}

interface RowProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}

function Row({ icon, label, value, onPress, rightElement, danger }: RowProps) {
  const colors = useColors();
  const content = (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.rowIcon, { backgroundColor: danger ? colors.destructive + "22" : colors.secondary }]}>
        <Feather name={icon as any} size={16} color={danger ? colors.destructive : colors.mutedForeground} />
      </View>
      <View style={styles.rowContent}>
        <Text
          style={[
            styles.rowLabel,
            {
              color: danger ? colors.destructive : colors.foreground,
              fontFamily: "Inter_500Medium",
            },
          ]}
        >
          {label}
        </Text>
        {value ? <Muted style={styles.rowValue}>{value}</Muted> : null}
      </View>
      {rightElement ?? (
        onPress ? <Feather name="chevron-right" size={16} color={colors.mutedForeground} /> : null
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
}

export default function SettingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    reminderTime,
    setReminderTime,
    notificationsEnabled,
    setNotificationsEnabled,
    resetAppData,
  } = useApp();

  const [showTimePicker, setShowTimePicker] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleReset = () => {
    Alert.alert(
      "Reset App Data",
      "This will erase all your journal entries, progress, and settings. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset Everything",
          style: "destructive",
          onPress: async () => {
            await resetAppData();
            router.replace("/onboarding");
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingHorizontal: 20, gap: 4, marginBottom: 20 }}>
        <View style={styles.topRow}>
          <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Settings
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.closeBtn, { borderColor: colors.border }]}
          >
            <Feather name="x" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Subheading style={styles.sectionTitle}>Notifications</Subheading>
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row
            icon="bell"
            label="Daily Reminder"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={colors.primaryForeground}
              />
            }
          />
          <Row
            icon="clock"
            label="Reminder Time"
            value={formatTime(reminderTime)}
            onPress={() => setShowTimePicker((v) => !v)}
          />
        </View>
        {showTimePicker && (
          <View style={[styles.timePicker, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {REMINDER_TIMES.map((time) => (
              <TouchableOpacity
                key={time}
                onPress={() => {
                  setReminderTime(time);
                  setShowTimePicker(false);
                }}
                style={[
                  styles.timeOption,
                  {
                    backgroundColor: reminderTime === time ? colors.primary + "22" : "transparent",
                    borderColor: reminderTime === time ? colors.primary + "44" : "transparent",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.timeText,
                    {
                      color: reminderTime === time ? colors.primary : colors.foreground,
                      fontFamily: reminderTime === time ? "Inter_600SemiBold" : "Inter_400Regular",
                    },
                  ]}
                >
                  {formatTime(time)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Subheading style={styles.sectionTitle}>Content</Subheading>
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row
            icon="book"
            label="Library"
            onPress={() => router.push("/library")}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Subheading style={styles.sectionTitle}>Account</Subheading>
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row
            icon="star"
            label="Premium"
            value="Coming soon"
          />
          <Row
            icon="upload"
            label="Export Journal"
            value="Coming soon"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Subheading style={styles.sectionTitle}>Support</Subheading>
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row icon="shield" label="Privacy Policy" value="Coming soon" />
          <Row icon="help-circle" label="Support" value="Coming soon" />
          <Row icon="info" label="App Version" value={APP_VERSION} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row
            icon="trash-2"
            label="Reset App Data"
            onPress={handleReset}
            danger
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  sectionCard: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rowContent: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 15,
  },
  rowValue: {
    fontSize: 13,
    marginTop: 1,
  },
  timePicker: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  timeOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 8,
  },
  timeText: {
    fontSize: 15,
  },
});
