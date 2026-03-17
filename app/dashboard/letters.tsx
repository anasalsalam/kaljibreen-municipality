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
import { getLetters, type Letter, type LetterType } from "@/lib/storage";

const TYPE_COLORS: Record<string, string> = {
  "صادر": "#3B82F6",
  "وارد": "#10B981",
  "داخلي": "#8B5CF6",
};

const TYPE_ICONS: Record<string, string> = {
  "صادر": "paperplane.fill",
  "وارد": "envelope.fill",
  "داخلي": "doc.fill",
};

const FILTER_OPTIONS: (LetterType | "الكل")[] = ["الكل", "وارد", "صادر", "داخلي"];

export default function LettersScreen() {
  const colors = useColors();
  const [letters, setLetters] = useState<Letter[]>([]);
  const [filtered, setFiltered] = useState<Letter[]>([]);
  const [activeFilter, setActiveFilter] = useState<LetterType | "الكل">("الكل");
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  useEffect(() => {
    loadLetters();
  }, []);

  useEffect(() => {
    if (activeFilter === "الكل") {
      setFiltered(letters);
    } else {
      setFiltered(letters.filter((l) => l.type === activeFilter));
    }
  }, [letters, activeFilter]);

  const loadLetters = async () => {
    const data = await getLetters();
    setLetters(data);
  };

  const unreadCount = letters.filter((l) => !l.isRead).length;

  const renderLetter = ({ item }: { item: Letter }) => {
    const typeColor = TYPE_COLORS[item.type] || colors.muted;
    const typeIcon = TYPE_ICONS[item.type] || "doc.fill";

    return (
      <TouchableOpacity
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
          !item.isRead && { borderRightWidth: 4, borderRightColor: typeColor },
        ]}
        onPress={() => setSelectedLetter(item)}
        activeOpacity={0.7}
      >
        <View style={styles.cardLeft}>
          <View style={[styles.typeIcon, { backgroundColor: typeColor + "15" }]}>
            <IconSymbol name={typeIcon} size={20} color={typeColor} />
          </View>
          {!item.isRead && <View style={[styles.unreadDot, { backgroundColor: typeColor }]} />}
        </View>
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <Text style={[styles.date, { color: colors.muted }]}>{item.date}</Text>
            <View style={[styles.typeBadge, { backgroundColor: typeColor + "15" }]}>
              <Text style={[styles.typeText, { color: typeColor }]}>{item.type}</Text>
            </View>
          </View>
          <Text style={[styles.subject, { color: colors.foreground }]} numberOfLines={1}>
            {item.subject}
          </Text>
          <Text style={[styles.fromTo, { color: colors.muted }]}>
            {item.type === "صادر" ? `إلى: ${item.to}` : `من: ${item.from}`}
          </Text>
          <Text style={[styles.letterNum, { color: colors.muted }]}>{item.number}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // Letter Detail Modal
  if (selectedLetter) {
    const typeColor = TYPE_COLORS[selectedLetter.type] || colors.muted;
    return (
      <ScreenContainer>
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => setSelectedLetter(null)} style={styles.backBtn}>
            <IconSymbol name="arrow.right" size={22} color={colors.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>تفاصيل المراسلة</Text>
          <View style={[styles.typeBadge, { backgroundColor: typeColor + "15" }]}>
            <Text style={[styles.typeText, { color: typeColor }]}>{selectedLetter.type}</Text>
          </View>
        </View>
        <FlatList
          data={[selectedLetter]}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.detailContent}
          renderItem={() => (
            <View style={styles.detailContainer}>
              <View style={[styles.detailCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.detailSubject, { color: colors.foreground }]}>{selectedLetter.subject}</Text>
                <View style={styles.detailMeta}>
                  <DetailRow label="رقم المراسلة" value={selectedLetter.number} colors={colors} />
                  <DetailRow label="من" value={selectedLetter.from} colors={colors} />
                  <DetailRow label="إلى" value={selectedLetter.to} colors={colors} />
                  <DetailRow label="التاريخ" value={selectedLetter.date} colors={colors} />
                  <DetailRow label="القسم" value={selectedLetter.department} colors={colors} />
                </View>
              </View>
              <View style={[styles.contentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.contentTitle, { color: colors.foreground }]}>نص المراسلة</Text>
                <Text style={[styles.contentText, { color: colors.foreground }]}>{selectedLetter.content}</Text>
              </View>
            </View>
          )}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>المراسلات</Text>
        {unreadCount > 0 && (
          <View style={[styles.unreadBadge, { backgroundColor: colors.error }]}>
            <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
          </View>
        )}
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

      {/* Letters List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderLetter}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="envelope.fill" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>لا توجد مراسلات</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

function DetailRow({ label, value, colors }: { label: string; value: string; colors: any }) {
  return (
    <View style={styles.detailRow}>
      <Text style={[styles.detailValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.detailLabel, { color: colors.muted }]}>{label}</Text>
    </View>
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
  unreadBadge: { width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  unreadBadgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  filterContainer: { borderBottomWidth: 1 },
  filterList: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterTab: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  filterText: { fontSize: 13, fontWeight: "600" },
  listContent: { padding: 16, gap: 10 },
  card: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    flexDirection: "row-reverse",
    gap: 12,
    alignItems: "flex-start",
  },
  cardLeft: { alignItems: "center", gap: 6 },
  typeIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
  cardContent: { flex: 1, gap: 4, alignItems: "flex-end" },
  cardHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", width: "100%" },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  typeText: { fontSize: 11, fontWeight: "700" },
  date: { fontSize: 11 },
  subject: { fontSize: 14, fontWeight: "700", textAlign: "right" },
  fromTo: { fontSize: 12, textAlign: "right" },
  letterNum: { fontSize: 11, textAlign: "right" },
  emptyContainer: { alignItems: "center", paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 16 },
  // Detail styles
  detailContent: { padding: 16, gap: 14 },
  detailContainer: { gap: 14 },
  detailCard: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 14 },
  detailSubject: { fontSize: 18, fontWeight: "700", textAlign: "right" },
  detailMeta: { gap: 10 },
  detailRow: { gap: 2, alignItems: "flex-end" },
  detailLabel: { fontSize: 11, fontWeight: "600" },
  detailValue: { fontSize: 14, textAlign: "right" },
  contentCard: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  contentTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  contentText: { fontSize: 14, textAlign: "right", lineHeight: 24 },
});
