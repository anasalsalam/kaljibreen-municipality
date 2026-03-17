import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getProjects, type Project, type ProjectStatus } from "@/lib/storage";

const STATUS_COLORS: Record<string, string> = {
  "مخطط": "#6B7280",
  "قيد التنفيذ": "#3B82F6",
  "مكتمل": "#10B981",
  "متوقف": "#EF4444",
};

const FILTER_OPTIONS: (ProjectStatus | "الكل")[] = ["الكل", "مخطط", "قيد التنفيذ", "مكتمل", "متوقف"];

export default function ProjectsScreen() {
  const colors = useColors();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filtered, setFiltered] = useState<Project[]>([]);
  const [activeFilter, setActiveFilter] = useState<ProjectStatus | "الكل">("الكل");

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (activeFilter === "الكل") {
      setFiltered(projects);
    } else {
      setFiltered(projects.filter((p) => p.status === activeFilter));
    }
  }, [projects, activeFilter]);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("ar-SA") + " ريال";
  };

  const renderProject = ({ item }: { item: Project }) => {
    const statusColor = STATUS_COLORS[item.status] || colors.muted;
    const progressPercent = Math.min(100, Math.max(0, item.progress));

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + "20" }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
          </View>
          <Text style={[styles.department, { color: colors.muted }]}>{item.department}</Text>
        </View>

        <Text style={[styles.projectName, { color: colors.foreground }]}>{item.name}</Text>
        <Text style={[styles.description, { color: colors.muted }]} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressValue, { color: colors.primary }]}>{progressPercent}%</Text>
            <Text style={[styles.progressLabel, { color: colors.muted }]}>نسبة الإنجاز</Text>
          </View>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercent}%` as any, backgroundColor: statusColor },
              ]}
            />
          </View>
        </View>

        {/* Budget */}
        <View style={[styles.budgetRow, { borderTopColor: colors.border }]}>
          <View style={styles.budgetItem}>
            <Text style={[styles.budgetValue, { color: colors.error }]}>{formatCurrency(item.spent)}</Text>
            <Text style={[styles.budgetLabel, { color: colors.muted }]}>المصروف</Text>
          </View>
          <View style={[styles.budgetDivider, { backgroundColor: colors.border }]} />
          <View style={styles.budgetItem}>
            <Text style={[styles.budgetValue, { color: colors.success }]}>{formatCurrency(item.budget)}</Text>
            <Text style={[styles.budgetLabel, { color: colors.muted }]}>الميزانية</Text>
          </View>
        </View>

        {/* Meta */}
        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { color: colors.muted }]}>{item.endDate}</Text>
          <View style={styles.dot} />
          <Text style={[styles.metaText, { color: colors.muted }]}>{item.startDate}</Text>
          <View style={styles.dot} />
          <Text style={[styles.metaText, { color: colors.muted }]}>م. {item.manager}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>المشاريع</Text>
        <View style={styles.countBadge}>
          <Text style={[styles.countText, { color: colors.primary }]}>{filtered.length}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={[styles.filterContainer, { borderBottomColor: colors.border }]}>
        <FlatList
          horizontal
          inverted
          data={FILTER_OPTIONS}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterTab,
                activeFilter === item && { backgroundColor: colors.primary },
                activeFilter !== item && { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 },
              ]}
              onPress={() => setActiveFilter(item)}
            >
              <Text style={[styles.filterText, { color: activeFilter === item ? "#FFFFFF" : colors.muted }]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Projects List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderProject}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="hammer.fill" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>لا توجد مشاريع</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 10,
  },
  backBtn: { padding: 4 },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: "700", textAlign: "right" },
  countBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: "#1B3A6B20" },
  countText: { fontSize: 13, fontWeight: "700" },
  filterContainer: { borderBottomWidth: 1 },
  filterList: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterTab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  filterText: { fontSize: 13, fontWeight: "600" },
  listContent: { padding: 16, gap: 14 },
  card: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  cardHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "700" },
  department: { fontSize: 12 },
  projectName: { fontSize: 16, fontWeight: "700", textAlign: "right" },
  description: { fontSize: 13, textAlign: "right", lineHeight: 20 },
  progressSection: { gap: 8 },
  progressHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  progressLabel: { fontSize: 12 },
  progressValue: { fontSize: 14, fontWeight: "700" },
  progressBar: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: 8, borderRadius: 4 },
  budgetRow: {
    flexDirection: "row-reverse",
    borderTopWidth: 1,
    paddingTop: 12,
    alignItems: "center",
  },
  budgetItem: { flex: 1, alignItems: "center", gap: 2 },
  budgetLabel: { fontSize: 11 },
  budgetValue: { fontSize: 13, fontWeight: "700" },
  budgetDivider: { width: 1, height: 32 },
  metaRow: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  metaText: { fontSize: 11 },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: "#9CA3AF" },
  emptyContainer: { alignItems: "center", paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 16 },
});
