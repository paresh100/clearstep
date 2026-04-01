import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
import { LibraryCategoryCard } from "@/components/LibraryCategoryCard";
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { LibraryCategory, LIBRARY_CATEGORIES } from "@/data/content";
import { useColors } from "@/hooks/useColors";

const CATEGORY_META: Record<string, { icon: string; color: string }> = {
  confidence: { icon: "award", color: "#FBBF24" },
  discipline: { icon: "target", color: "#4ECDC4" },
  focus: { icon: "crosshair", color: "#60A5FA" },
  burnout: { icon: "battery", color: "#F97316" },
  anxiety: { icon: "zap", color: "#A78BFA" },
  "starting-over": { icon: "refresh-cw", color: "#10B981" },
  "hard-decisions": { icon: "git-branch", color: "#EF4444" },
  "letting-go": { icon: "wind", color: "#9CA3AF" },
  "self-respect": { icon: "shield", color: "#C8A96E" },
  heartbreak: { icon: "heart", color: "#F472B6" },
};

function CategoryDetail({
  category,
  onBack,
}: {
  category: LibraryCategory;
  onBack: () => void;
}) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const meta = CATEGORY_META[category.id] ?? { icon: "book", color: colors.primary };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity
        onPress={onBack}
        style={[styles.backButton, { borderColor: colors.border }]}
      >
        <Feather name="arrow-left" size={20} color={colors.foreground} />
        <Text style={[styles.backText, { color: colors.foreground, fontFamily: "Inter_500Medium" }]}>
          Library
        </Text>
      </TouchableOpacity>

      <View style={styles.categoryHeader}>
        <View style={[styles.categoryIconLarge, { backgroundColor: meta.color + "20" }]}>
          <Feather name={meta.icon as any} size={32} color={meta.color} />
        </View>
        <Heading style={{ marginTop: 14 }}>{category.title}</Heading>
        <Muted style={{ marginTop: 4 }}>{category.description}</Muted>
        <View style={[styles.entryBadge, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="book-open" size={12} color={colors.mutedForeground} />
          <Muted style={{ fontSize: 12 }}>{category.entries.length} entries</Muted>
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 24 }}>
        {category.entries.map((entry, i) => (
          <View key={i} style={styles.entryGroup}>
            <View style={[styles.entryNumber, { backgroundColor: meta.color + "18", borderColor: meta.color + "30" }]}>
              <Text style={[styles.entryNumberText, { color: meta.color, fontFamily: "Inter_700Bold" }]}>
                {String(i + 1).padStart(2, "0")}
              </Text>
            </View>
            <Card style={styles.entryCard}>
              <SectionLabel text="Truth" />
              <Body style={{ color: colors.foreground }}>{entry.truth}</Body>
            </Card>
            <Card style={styles.entryCard}>
              <SectionLabel text="Reframe" />
              <Body style={{ color: colors.accent }}>{entry.reframe}</Body>
            </Card>
            <Card style={[styles.entryCard, { borderColor: meta.color + "44", backgroundColor: meta.color + "0A", borderWidth: 1 }]}>
              <SectionLabel text="Action" />
              <Body style={{ color: colors.foreground, fontFamily: "Inter_500Medium" }}>{entry.action}</Body>
            </Card>
            <Card style={styles.entryCard}>
              <SectionLabel text="Reflect" />
              <Body style={{ color: colors.mutedForeground }}>{entry.reflect}</Body>
            </Card>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export default function LibraryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selected, setSelected] = useState<LibraryCategory | null>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  if (selected) {
    return (
      <View style={[{ flex: 1, backgroundColor: colors.background, paddingTop: topPad }]}>
        <CategoryDetail category={selected} onBack={() => setSelected(null)} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingHorizontal: 20, gap: 4, marginBottom: 16 }}>
        <View style={styles.topRow}>
          <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Library
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.closeBtn, { borderColor: colors.border }]}
          >
            <Feather name="x" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
        <Subheading>Browse mindset packs by need.</Subheading>
      </View>

      <View style={styles.categoriesContainer}>
        {LIBRARY_CATEGORIES.map((cat) => (
          <LibraryCategoryCard
            key={cat.id}
            category={cat}
            onPress={() => setSelected(cat)}
          />
        ))}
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
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryHeader: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    alignItems: "flex-start",
  },
  categoryIconLarge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  entryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backText: {
    fontSize: 15,
  },
  entryGroup: {
    gap: 10,
    position: "relative",
  },
  entryNumber: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: "flex-start",
    marginBottom: 2,
  },
  entryNumberText: {
    fontSize: 13,
  },
  entryCard: {
    gap: 6,
  },
});
