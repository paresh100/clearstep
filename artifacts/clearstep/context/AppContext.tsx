import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Mood =
  | "stuck"
  | "stressed"
  | "flat"
  | "angry"
  | "tired"
  | "anxious"
  | "distracted"
  | "overwhelmed"
  | "low confidence"
  | "focused"
  | "strong";

export interface JournalEntry {
  id: string;
  date: string;
  feeling: string;
  avoiding: string;
  nextStep: string;
  honestThought: string;
  tags: string[];
  createdAt: number;
}

export interface DailyReset {
  date: string;
  completed: boolean;
  actionCompleted: boolean;
  mood?: Mood;
}

export interface ProgressData {
  daysUsed: number;
  actionsCompleted: number;
  currentStreak: number;
  weeklyDays: boolean[];
  moodsLogged: number;
  journalEntries: number;
  moodHistory: { mood: Mood; date: string }[];
  resetCompletions: number;
}

interface AppContextType {
  onboardingDone: boolean;
  completeOnboarding: () => void;

  todayReset: DailyReset | null;
  completeAction: () => void;
  markResetViewed: () => void;
  logMood: (mood: Mood) => void;

  journal: JournalEntry[];
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "createdAt">) => void;
  deleteJournalEntry: (id: string) => void;

  progress: ProgressData;

  reminderTime: string;
  setReminderTime: (time: string) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;

  resetAppData: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function getWeekDays(): boolean[] {
  const days: boolean[] = [false, false, false, false, false, false, false];
  const today = new Date();
  const dayOfWeek = today.getDay();
  days[dayOfWeek] = true;
  return days;
}

const defaultProgress: ProgressData = {
  daysUsed: 0,
  actionsCompleted: 0,
  currentStreak: 0,
  weeklyDays: [false, false, false, false, false, false, false],
  moodsLogged: 0,
  journalEntries: 0,
  moodHistory: [],
  resetCompletions: 0,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [todayReset, setTodayReset] = useState<DailyReset | null>(null);
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [progress, setProgress] = useState<ProgressData>(defaultProgress);
  const [reminderTime, setReminderTimeState] = useState("08:00");
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [onb, reset, jour, prog, remTime, notifEnabled] = await Promise.all([
        AsyncStorage.getItem("onboarding_done"),
        AsyncStorage.getItem("today_reset"),
        AsyncStorage.getItem("journal"),
        AsyncStorage.getItem("progress"),
        AsyncStorage.getItem("reminder_time"),
        AsyncStorage.getItem("notifications_enabled"),
      ]);

      if (onb === "true") setOnboardingDone(true);

      const today = todayStr();
      if (reset) {
        const parsed: DailyReset = JSON.parse(reset);
        if (parsed.date === today) {
          setTodayReset(parsed);
        } else {
          const newReset: DailyReset = { date: today, completed: false, actionCompleted: false };
          setTodayReset(newReset);
          await AsyncStorage.setItem("today_reset", JSON.stringify(newReset));
        }
      } else {
        const newReset: DailyReset = { date: today, completed: false, actionCompleted: false };
        setTodayReset(newReset);
        await AsyncStorage.setItem("today_reset", JSON.stringify(newReset));
      }

      if (jour) setJournal(JSON.parse(jour));
      if (prog) {
        const parsedProg: ProgressData = JSON.parse(prog);
        setProgress(parsedProg);
      }
      if (remTime) setReminderTimeState(remTime);
      if (notifEnabled !== null) setNotificationsEnabledState(notifEnabled === "true");
    } catch (e) {
    }
  };

  const completeOnboarding = useCallback(async () => {
    setOnboardingDone(true);
    await AsyncStorage.setItem("onboarding_done", "true");
  }, []);

  const completeAction = useCallback(async () => {
    const today = todayStr();
    const updated: DailyReset = {
      date: today,
      completed: true,
      actionCompleted: true,
      mood: todayReset?.mood,
    };
    setTodayReset(updated);
    await AsyncStorage.setItem("today_reset", JSON.stringify(updated));

    setProgress((prev) => {
      const updated: ProgressData = {
        ...prev,
        actionsCompleted: prev.actionsCompleted + 1,
        daysUsed: prev.daysUsed + (prev.weeklyDays[new Date().getDay()] ? 0 : 1),
        currentStreak: prev.currentStreak + 1,
        weeklyDays: getWeekDays(),
        resetCompletions: prev.resetCompletions + 1,
      };
      AsyncStorage.setItem("progress", JSON.stringify(updated));
      return updated;
    });
  }, [todayReset]);

  const markResetViewed = useCallback(async () => {
    const today = todayStr();
    const updated: DailyReset = {
      date: today,
      completed: todayReset?.completed ?? false,
      actionCompleted: todayReset?.actionCompleted ?? false,
      mood: todayReset?.mood,
    };
    setTodayReset(updated);
    await AsyncStorage.setItem("today_reset", JSON.stringify(updated));

    setProgress((prev) => {
      const dayIndex = new Date().getDay();
      if (!prev.weeklyDays[dayIndex]) {
        const newWeekly = [...prev.weeklyDays];
        newWeekly[dayIndex] = true;
        const updated: ProgressData = {
          ...prev,
          daysUsed: prev.daysUsed + 1,
          weeklyDays: newWeekly,
        };
        AsyncStorage.setItem("progress", JSON.stringify(updated));
        return updated;
      }
      return prev;
    });
  }, [todayReset]);

  const logMood = useCallback(async (mood: Mood) => {
    const today = todayStr();
    const updated: DailyReset = {
      date: today,
      completed: todayReset?.completed ?? false,
      actionCompleted: todayReset?.actionCompleted ?? false,
      mood,
    };
    setTodayReset(updated);
    await AsyncStorage.setItem("today_reset", JSON.stringify(updated));

    setProgress((prev) => {
      const newHistory = [
        { mood, date: today },
        ...prev.moodHistory.slice(0, 29),
      ];
      const updated: ProgressData = {
        ...prev,
        moodsLogged: prev.moodsLogged + 1,
        moodHistory: newHistory,
      };
      AsyncStorage.setItem("progress", JSON.stringify(updated));
      return updated;
    });
  }, [todayReset]);

  const addJournalEntry = useCallback(async (entry: Omit<JournalEntry, "id" | "createdAt">) => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    const newEntry: JournalEntry = { ...entry, id, createdAt: Date.now() };
    setJournal((prev) => {
      const updated = [newEntry, ...prev];
      AsyncStorage.setItem("journal", JSON.stringify(updated));
      return updated;
    });
    setProgress((prev) => {
      const updated: ProgressData = { ...prev, journalEntries: prev.journalEntries + 1 };
      AsyncStorage.setItem("progress", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteJournalEntry = useCallback(async (id: string) => {
    setJournal((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      AsyncStorage.setItem("journal", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const setReminderTime = useCallback(async (time: string) => {
    setReminderTimeState(time);
    await AsyncStorage.setItem("reminder_time", time);
  }, []);

  const setNotificationsEnabled = useCallback(async (val: boolean) => {
    setNotificationsEnabledState(val);
    await AsyncStorage.setItem("notifications_enabled", val.toString());
  }, []);

  const resetAppData = useCallback(async () => {
    await AsyncStorage.multiRemove([
      "onboarding_done",
      "today_reset",
      "journal",
      "progress",
      "reminder_time",
      "notifications_enabled",
    ]);
    setOnboardingDone(false);
    setTodayReset(null);
    setJournal([]);
    setProgress(defaultProgress);
    setReminderTimeState("08:00");
    setNotificationsEnabledState(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        onboardingDone,
        completeOnboarding,
        todayReset,
        completeAction,
        markResetViewed,
        logMood,
        journal,
        addJournalEntry,
        deleteJournalEntry,
        progress,
        reminderTime,
        setReminderTime,
        notificationsEnabled,
        setNotificationsEnabled,
        resetAppData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
