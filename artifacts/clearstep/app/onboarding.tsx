import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    title: "One clear step.",
    body: "Not a list. Not a plan. Just the one thing that moves you forward today.",
    icon: "arrow-forward-circle-outline" as const,
  },
  {
    id: "2",
    title: "No fluff. Just clarity.",
    body: "Direct truths. Honest reframes. Actions that cut through the noise.",
    icon: "filter-outline" as const,
  },
  {
    id: "3",
    title: "Check in. Reset. Move.",
    body: "Name where you are. Get what you need. Leave with something to do.",
    icon: "refresh-outline" as const,
  },
  {
    id: "4",
    title: "Begin.",
    body: "Set a daily reminder and start your first reset. You do not need to be ready.",
    icon: "flag-outline" as const,
  },
];

function Dot({ active, color }: { active: boolean; color: string }) {
  const scale = useSharedValue(active ? 1 : 0.6);
  const opacity = useSharedValue(active ? 1 : 0.35);

  useEffect(() => {
    scale.value = withSpring(active ? 1 : 0.6);
    opacity.value = withSpring(active ? 1 : 0.35);
  }, [active]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));
  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: color },
        style,
      ]}
    />
  );
}

export default function OnboardingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { completeOnboarding } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  );

  const handleNext = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (activeIndex < SLIDES.length - 1) {
      flatRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      handleStart();
    }
  };

  const handleStart = async () => {
    await completeOnboarding();
    router.replace("/(tabs)");
  };

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: topPad, paddingBottom: bottomPad }]}>
      <View style={styles.header}>
        <Text style={[styles.appName, { color: colors.primary, fontFamily: "Inter_700Bold" }]}>
          ClearStep
        </Text>
        {!isLast && (
          <TouchableOpacity onPress={handleStart}>
            <Text style={[styles.skip, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              Skip
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={flatRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        viewabilityConfig={viewConfig.current}
        onViewableItemsChanged={onViewableItemsChanged.current}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.iconCircle, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
              <Ionicons name={item.icon} size={48} color={colors.primary} />
            </View>
            <Text style={[styles.slideTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
              {item.title}
            </Text>
            <Text style={[styles.slideBody, { color: colors.mutedForeground, fontFamily: "Inter_400Regular" }]}>
              {item.body}
            </Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <Dot key={i} active={i === activeIndex} color={colors.primary} />
          ))}
        </View>
        <PrimaryButton
          title={isLast ? "Start Resetting" : "Next"}
          onPress={handleNext}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  appName: {
    fontSize: 18,
    letterSpacing: -0.3,
  },
  skip: {
    fontSize: 15,
  },
  slide: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 24,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginBottom: 8,
  },
  slideTitle: {
    fontSize: 30,
    textAlign: "center",
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  slideBody: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 26,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 20,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  button: {
    width: "100%",
  },
});
