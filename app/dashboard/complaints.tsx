import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
} from "react-native";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getComplaints, type Complaint, type ComplaintStatus } from "@/lib/storage";

const STATUS_COLORS: Record<string, string> = {
  "جديدة": "#3B82F6",
  "قيد المعالجة": "#F59E0B",
  "مكتملة": "#10B981",
  "مرفوضة": "#EF4444",
};

const FILTER_OPTIONS: (ComplaintStatus | "الكل")[] = ["الكل", "جديدة", "قيد المعالجة", "مكتملة", "مرفوضة"];

export default function ComplaintsScreen() {
  const colors = useColors();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filtered, setFiltered] = useState<Complaint[]>([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<ComplaintStatus | "الكل">("الكل");

  useEffect(() => {
    loadComplaints();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [complaints, search, activeFilter]);

  const loadComplaints = async () => {
    const data = await getComplaints();
    setComplaints(data);
  };

  const applyFilter = () => {
    let result = complaints;
    if (activeFilter !== "الكل") {
      result = result.filter((c) => c.status === activeFilter);
    }
    if (search.trim()) {
      result = result.filter(
        (c) =>
          c.subject.includes(search) ||
          c.trackingNumber.includes(search) ||
          c.location.includes(search) ||
          c.submitterName.includes(search)
      );
    }
    setFiltered(result);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ar-SA", {
      month: "short",
      day: "numeric",
    });
  };

  const renderComplaint = ({ item }: { item: Complaint }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={() => router.push({ pathname: "/dashboard/complaint-detail", params: { id: item.id } } as any)}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] + "20" }]}>
          <Text style={[styles.statusText, { color: STATUS_COLORS[item.status] }]}>{item.status}</Text>
        </View>
        <Text style={[styles.trackingNum, { color: colors.muted }]}>{item.trackingNumber}</Text>
      </View>
      <Text style={[styles.subject, { color: colors.foreground }]}>{item.subject}</Text>
      <View style={styles.cardMeta}>
        <Text style={[styles.metaText, { color: colors.muted }]}>{formatDate(item.createdAt)}</Text>
        <View style={styles.dot} />
        <Text style={[styles.metaText, { color: colors.muted }]}>{item.category}</Text>
        <View style={styles.dot} />
        <Text style={[styles.metaText, { color: colors.muted }]}>{item.submitterName}</Text>
      </View>
      <Text style={[styles.location, { color: colors.muted }]}>
        <IconSymbol name="location.fill" size={12} color={colors.muted} /> {item.location}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>إدارة الشكاوى</Text>
        <View style={styles.countBadge}>
          <Text style={[styles.countText, { color: colors.primary }]}>{filtered.length}</Text>
        </View>
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={[styles.searchBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <IconSymbol name="magnifyingglass" size={18} color={colors.muted} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="بحث بالموضوع أو الاسم أو الرقم..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
            textAlign="right"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <IconSymbol name="xmark" size={16} color={colors.muted} />
            </TouchableOpacity>
          )}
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

      {/* Complaints List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderComplaint}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="exclamationmark.circle.fill" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>لا توجد شكاوى</Text>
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
  searchContainer: { paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1 },
  searchBox: {
    flexDirection: "row-reverse",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14 },
  filterContainer: { borderBottomWidth: 1 },
  filterList: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterTab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  filterText: { fontSize: 13, fontWeight: "600" },
  listContent: { padding: 16, gap: 12 },
  card: { borderRadius: 14, padding: 14, borderWidth: 1, gap: 8 },
  cardHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "700" },
  trackingNum: { fontSize: 12 },
  subject: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  cardMeta: { flexDirection: "row-reverse", alignItems: "center", gap: 6 },
  metaText: { fontSize: 12 },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: "#9CA3AF" },
  location: { fontSize: 12, textAlign: "right" },
  emptyContainer: { alignItems: "center", paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 16 },
});
