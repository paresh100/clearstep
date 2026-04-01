import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { SectionLabel } from "@/components/SectionLabel";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { LibraryCategory, LIBRARY_CATEGORIES } from "@/data/content";
import { useColors } from "@/hooks/useColors";

function CategoryList({ onSelect }: { onSelect: (cat: LibraryCategory) => void }) {
  const colors = useColors();
  return (
    <View style={styles.catGrid}>
      {LIBRARY_CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          activeOpacity={0.8}
          onPress={() => onSelect(cat)}
          style={[
            styles.catCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
              borderColor: colors.border,
              borderWidth: 1,
            },
          ]}
        >
          <Text style={[styles.catTitle, { color: colors.foreground, fontFamily: "Inter_600SemiBold" }]}>
            {cat.title}
          </Text>
          <Muted numberOfLines={2}>{cat.description}</Muted>
          <View style={styles.entryCount}>
            <Feather name="book" size={12} color={colors.mutedForeground} />
            <Muted style={{ fontSize: 12 }}>{cat.entries.length} entries</Muted>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function CategoryDetail({
  category,
  onBack,
}: {
  category: LibraryCategory;
  onBack: () => void;
}) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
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

      <View style={{ paddingHorizontal: 20, gap: 6, marginBottom: 20 }}>
        <Heading>{category.title}</Heading>
        <Muted>{category.description}</Muted>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 16 }}>
        {category.entries.map((entry, i) => (
          <View key={i} style={styles.entryGroup}>
            <Card style={styles.entryCard}>
              <SectionLabel text="Truth" />
              <Body style={{ color: colors.foreground }}>{entry.truth}</Body>
            </Card>
            <Card style={styles.entryCard}>
              <SectionLabel text="Reframe" />
              <Body style={{ color: colors.accent }}>{entry.reframe}</Body>
            </Card>
            <Card style={[styles.entryCard, { borderColor: colors.primary + "44", backgroundColor: colors.primary + "0A", borderWidth: 1 }]}>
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
      <View style={{ paddingHorizontal: 20, gap: 4, marginBottom: 12 }}>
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
      <View style={{ paddingHorizontal: 20 }}>
        <CategoryList onSelect={setSelected} />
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
  catGrid: {
    gap: 12,
  },
  catCard: {
    padding: 18,
    gap: 6,
  },
  catTitle: {
    fontSize: 17,
  },
  entryCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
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
  },
  entryCard: {
    gap: 6,
  },
});
