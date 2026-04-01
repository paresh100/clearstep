import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { EMERGENCY_CONTENT } from "@/data/content";
import { useColors } from "@/hooks/useColors";

function getEmergencyContent() {
  const idx = Math.floor(Math.random() * EMERGENCY_CONTENT.length);
  return EMERGENCY_CONTENT[idx];
}

export default function ResetScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [content, setContent] = useState<typeof EMERGENCY_CONTENT[0] | null>(null);
  const [triggered, setTriggered] = useState(false);

  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handleReset = () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    scale.value = withSequence(
      withTiming(0.97, { duration: 80 }),
      withTiming(1.02, { duration: 100 }),
      withTiming(1, { duration: 80 })
    );
    setContent(getEmergencyContent());
    setTriggered(true);
  };

  const handleAgain = () => {
    setContent(getEmergencyContent());
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Emergency Reset
          </Text>
          <Subheading>For the moments when everything feels like too much.</Subheading>
        </View>

        {!triggered ? (
          <Animated.View style={animStyle}>
            <Card
              style={[
                styles.resetCard,
                { backgroundColor: colors.destructive + "0F", borderColor: colors.destructive + "44" },
              ]}
            >
              <View style={[styles.iconContainer, { backgroundColor: colors.destructive + "18" }]}>
                <Feather name="zap" size={36} color={colors.destructive} />
              </View>
              <Heading style={{ textAlign: "center" }}>You are okay.</Heading>
              <Muted style={{ textAlign: "center" }}>
                Tap below to interrupt the spiral and get immediate direction.
              </Muted>
              <PrimaryButton
                title="Reset Me Now"
                onPress={handleReset}
                variant="danger"
                style={styles.resetButton}
              />
            </Card>
          </Animated.View>
        ) : content ? (
          <Animated.View style={[animStyle, styles.contentArea]}>
            <Card
              style={[styles.groundingCard, { borderColor: colors.destructive + "33" }]}
              elevated
            >
              <SectionLabel text="Stop" />
              <Body style={[styles.groundingText, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
                {content.grounding}
              </Body>
            </Card>

            <Card style={styles.contentCard}>
              <SectionLabel text="Right Now" />
              <Body style={{ color: colors.accent }}>{content.calming}</Body>
            </Card>

            <Card
              style={[
                styles.actionCard,
                { borderColor: colors.primary + "44", backgroundColor: colors.primary + "0A" },
              ]}
            >
              <SectionLabel text="One Action" />
              <Body style={{ color: colors.foreground, fontFamily: "Inter_500Medium" }}>
                {content.action}
              </Body>
            </Card>

            <PrimaryButton
              title="Give Me Another"
              onPress={handleAgain}
              variant="ghost"
              style={{ width: "100%" }}
            />
            <PrimaryButton
              title="Reset Again"
              onPress={() => { setTriggered(false); setContent(null); }}
              variant="secondary"
              style={{ width: "100%" }}
            />
          </Animated.View>
        ) : null}

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Feather name="info" size={16} color={colors.mutedForeground} />
            <Muted style={styles.infoText}>
              This is not a crisis service. If you are in danger, call emergency services.
            </Muted>
          </View>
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
  header: {
    gap: 4,
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
  },
  resetCard: {
    alignItems: "center",
    gap: 16,
    borderWidth: 1,
    paddingVertical: 32,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  resetButton: {
    width: "100%",
    marginTop: 8,
  },
  contentArea: {
    gap: 12,
  },
  groundingCard: {
    borderWidth: 1,
    gap: 8,
  },
  groundingText: {
    fontSize: 18,
    lineHeight: 28,
  },
  contentCard: {
    gap: 4,
  },
  actionCard: {
    borderWidth: 1,
    gap: 4,
  },
  infoCard: {
    marginTop: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  infoText: {
    flex: 1,
    lineHeight: 20,
  },
});
