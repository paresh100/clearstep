import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card } from "@/components/Card";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Body, Heading, Muted, Subheading } from "@/components/Typography";
import { JournalEntry, useApp } from "@/context/AppContext";
import { useColors } from "@/hooks/useColors";

const TAGS = ["work", "relationships", "confidence", "burnout", "discipline", "focus"];

function EntryCard({
  entry,
  onDelete,
}: {
  entry: JournalEntry;
  onDelete: () => void;
}) {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);
  const date = new Date(entry.createdAt);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card style={styles.entryCard}>
      <TouchableOpacity onPress={() => setExpanded((v) => !v)} activeOpacity={0.8}>
        <View style={styles.entryHeader}>
          <View style={styles.entryMeta}>
            <Muted>{dateStr}</Muted>
            {entry.tags.length > 0 && (
              <View style={styles.tagRow}>
                {entry.tags.slice(0, 2).map((tag) => (
                  <View
                    key={tag}
                    style={[styles.tagChip, { backgroundColor: colors.primary + "22", borderColor: colors.primary + "44" }]}
                  >
                    <Text style={[styles.tagText, { color: colors.primary, fontFamily: "Inter_500Medium" }]}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
          <View style={styles.entryActions}>
            <TouchableOpacity
              onPress={onDelete}
              style={styles.deleteBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="trash-2" size={14} color={colors.mutedForeground} />
            </TouchableOpacity>
            <Feather
              name={expanded ? "chevron-up" : "chevron-down"}
              size={16}
              color={colors.mutedForeground}
            />
          </View>
        </View>
        {!expanded && entry.feeling ? (
          <Body numberOfLines={2} style={{ color: colors.mutedForeground, marginTop: 6 }}>
            {entry.feeling}
          </Body>
        ) : null}
      </TouchableOpacity>

      {expanded && (
        <View style={[styles.expanded, { borderTopColor: colors.border }]}>
          {entry.feeling ? (
            <View style={styles.field}>
              <Muted>What I'm feeling</Muted>
              <Body>{entry.feeling}</Body>
            </View>
          ) : null}
          {entry.avoiding ? (
            <View style={styles.field}>
              <Muted>What I'm avoiding</Muted>
              <Body>{entry.avoiding}</Body>
            </View>
          ) : null}
          {entry.nextStep ? (
            <View style={styles.field}>
              <Muted>What I need to do next</Muted>
              <Body>{entry.nextStep}</Body>
            </View>
          ) : null}
          {entry.honestThought ? (
            <View style={styles.field}>
              <Muted>One honest thought</Muted>
              <Body>{entry.honestThought}</Body>
            </View>
          ) : null}
        </View>
      )}
    </Card>
  );
}

export default function JournalScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { journal, addJournalEntry, deleteJournalEntry } = useApp();

  const [writing, setWriting] = useState(false);
  const [feeling, setFeeling] = useState("");
  const [avoiding, setAvoiding] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [honestThought, setHonestThought] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 + 84 : insets.bottom + 84;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = async () => {
    if (!feeling && !avoiding && !nextStep && !honestThought) return;
    setSaving(true);
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await addJournalEntry({
      date: new Date().toISOString().split("T")[0],
      feeling,
      avoiding,
      nextStep,
      honestThought,
      tags: selectedTags,
    });
    setFeeling("");
    setAvoiding("");
    setNextStep("");
    setHonestThought("");
    setSelectedTags([]);
    setWriting(false);
    setSaving(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert("Delete Entry", "Remove this journal entry?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          if (Platform.OS !== "web") {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          }
          deleteJournalEntry(id);
        },
      },
    ]);
  };

  const inputStyle = {
    backgroundColor: colors.input,
    borderRadius: colors.radius - 2,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.foreground,
    fontFamily: "Inter_400Regular" as const,
    fontSize: 15,
    padding: 14,
    textAlignVertical: "top" as const,
  };

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 8, paddingBottom: bottomPad }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={[styles.screenTitle, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
            Journal
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (Platform.OS !== "web") {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }
              setWriting((v) => !v);
            }}
            style={[styles.newButton, { backgroundColor: colors.primary, borderRadius: colors.radius - 2 }]}
          >
            <Feather name={writing ? "x" : "plus"} size={18} color={colors.primaryForeground} />
          </TouchableOpacity>
        </View>

        {writing && (
          <Card style={styles.writeCard}>
            <Subheading style={{ marginBottom: 12 }}>New Entry</Subheading>

            <View style={styles.field}>
              <Muted>What I'm feeling</Muted>
              <TextInput
                value={feeling}
                onChangeText={setFeeling}
                style={[inputStyle, styles.textInput]}
                placeholder="Be honest..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.field}>
              <Muted>What I'm avoiding</Muted>
              <TextInput
                value={avoiding}
                onChangeText={setAvoiding}
                style={[inputStyle, styles.textInput]}
                placeholder="Name it..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.field}>
              <Muted>What I need to do next</Muted>
              <TextInput
                value={nextStep}
                onChangeText={setNextStep}
                style={[inputStyle, styles.textInput]}
                placeholder="One thing..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.field}>
              <Muted>One honest thought</Muted>
              <TextInput
                value={honestThought}
                onChangeText={setHonestThought}
                style={[inputStyle, styles.textInput]}
                placeholder="Don't edit it..."
                placeholderTextColor={colors.mutedForeground}
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.field}>
              <Muted>Tags</Muted>
              <View style={styles.tagGrid}>
                {TAGS.map((tag) => {
                  const selected = selectedTags.includes(tag);
                  return (
                    <TouchableOpacity
                      key={tag}
                      onPress={() => toggleTag(tag)}
                      style={[
                        styles.tagChip,
                        {
                          backgroundColor: selected ? colors.primary + "22" : colors.secondary,
                          borderColor: selected ? colors.primary + "44" : colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.tagText,
                          {
                            color: selected ? colors.primary : colors.mutedForeground,
                            fontFamily: selected ? "Inter_600SemiBold" : "Inter_400Regular",
                          },
                        ]}
                      >
                        {tag}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <PrimaryButton
              title="Save Entry"
              onPress={handleSave}
              loading={saving}
              disabled={!feeling && !avoiding && !nextStep && !honestThought}
              style={{ width: "100%", marginTop: 4 }}
            />
          </Card>
        )}

        {journal.length === 0 && !writing && (
          <View style={styles.emptyState}>
            <Feather name="book-open" size={36} color={colors.mutedForeground} />
            <Subheading style={{ textAlign: "center", marginTop: 12 }}>
              Your journal is empty.
            </Subheading>
            <Muted style={{ textAlign: "center" }}>
              Tap the + button to write your first entry.
            </Muted>
          </View>
        )}

        {journal.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onDelete={() => handleDelete(entry.id)}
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
  container: {
    paddingHorizontal: 20,
    gap: 12,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
  },
  newButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  writeCard: {
    gap: 14,
  },
  field: {
    gap: 6,
  },
  textInput: {
    minHeight: 70,
  },
  tagGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 13,
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: "center",
    gap: 6,
  },
  entryCard: {
    gap: 0,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  entryMeta: {
    flex: 1,
    gap: 6,
  },
  entryActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 12,
  },
  deleteBtn: {
    padding: 2,
  },
  tagRow: {
    flexDirection: "row",
    gap: 6,
  },
  expanded: {
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 12,
    gap: 12,
  },
});
