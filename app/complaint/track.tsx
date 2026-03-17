import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getComplaintByTracking, type Complaint } from "@/lib/storage";

const STATUS_COLORS: Record<string, string> = {
  "جديدة": "#3B82F6",
  "قيد المعالجة": "#F59E0B",
  "مكتملة": "#10B981",
  "مرفوضة": "#EF4444",
};

const STATUS_ICONS: Record<string, string> = {
  "جديدة": "clock.fill",
  "قيد المعالجة": "arrow.clockwise",
  "مكتملة": "checkmark.circle.fill",
  "مرفوضة": "xmark.circle.fill",
};

export default function TrackComplaintScreen() {
  const colors = useColors();
  const { prefill } = useLocalSearchParams<{ prefill?: string }>();
  const [trackingNumber, setTrackingNumber] = useState(prefill || "");
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (prefill) {
      handleSearch(prefill);
    }
  }, [prefill]);

  const handleSearch = async (number?: string) => {
    const searchNum = number || trackingNumber;
    if (!searchNum.trim()) {
      Alert.alert("خطأ", "يرجى إدخال رقم التتبع");
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const result = await getComplaintByTracking(searchNum.trim());
      setComplaint(result);
    } catch {
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusColor = complaint ? STATUS_COLORS[complaint.status] || colors.muted : colors.muted;
  const statusIcon = complaint ? STATUS_ICONS[complaint.status] || "info.circle.fill" : "info.circle.fill";

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>تتبع الشكوى</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search Section */}
        <View style={[styles.searchCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.searchTitle, { color: colors.foreground }]}>أدخل رقم التتبع</Text>
          <Text style={[styles.searchSubtitle, { color: colors.muted }]}>
            تابع حالة شكواك باستخدام رقم التتبع الذي تلقيته
          </Text>
          <View style={styles.searchRow}>
            <TextInput
              style={[styles.searchInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="مثال: BLD-2026-12345"
              placeholderTextColor={colors.muted}
              value={trackingNumber}
              onChangeText={setTrackingNumber}
              textAlign="right"
              autoCapitalize="characters"
              returnKeyType="search"
              onSubmitEditing={() => handleSearch()}
            />
            <TouchableOpacity
              style={[styles.searchBtn, { backgroundColor: colors.primary }]}
              onPress={() => handleSearch()}
              activeOpacity={0.8}
            >
              <IconSymbol name="magnifyingglass" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Loading */}
        {loading && (
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: colors.muted }]}>جاري البحث...</Text>
          </View>
        )}

        {/* Not Found */}
        {searched && !loading && !complaint && (
          <View style={[styles.notFoundCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <IconSymbol name="xmark.circle.fill" size={48} color={colors.error} />
            <Text style={[styles.notFoundTitle, { color: colors.foreground }]}>لم يتم العثور على الشكوى</Text>
            <Text style={[styles.notFoundSubtitle, { color: colors.muted }]}>
              تأكد من صحة رقم التتبع وحاول مرة أخرى
            </Text>
          </View>
        )}

        {/* Complaint Details */}
        {complaint && !loading && (
          <View style={styles.complaintContainer}>
            {/* Status Banner */}
            <View style={[styles.statusBanner, { backgroundColor: statusColor + "15", borderColor: statusColor + "40" }]}>
              <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
                <IconSymbol name={statusIcon} size={16} color="#FFFFFF" />
                <Text style={styles.statusText}>{complaint.status}</Text>
              </View>
              <Text style={[styles.trackingNum, { color: statusColor }]}>{complaint.trackingNumber}</Text>
            </View>

            {/* Complaint Info */}
            <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.infoTitle, { color: colors.foreground }]}>{complaint.subject}</Text>

              <View style={styles.infoRow}>
                <Text style={[styles.infoValue, { color: colors.foreground }]}>{complaint.category}</Text>
                <Text style={[styles.infoLabel, { color: colors.muted }]}>الفئة</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Text style={[styles.infoValue, { color: colors.foreground }]}>{complaint.location}</Text>
                <Text style={[styles.infoLabel, { color: colors.muted }]}>الموقع</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Text style={[styles.infoValue, { color: colors.foreground }]}>{complaint.description}</Text>
                <Text style={[styles.infoLabel, { color: colors.muted }]}>الوصف</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Text style={[styles.infoValue, { color: colors.foreground }]}>{formatDate(complaint.createdAt)}</Text>
                <Text style={[styles.infoLabel, { color: colors.muted }]}>تاريخ التقديم</Text>
              </View>

              {complaint.assignedTo && (
                <>
                  <View style={styles.divider} />
                  <View style={styles.infoRow}>
                    <Text style={[styles.infoValue, { color: colors.foreground }]}>{complaint.assignedTo}</Text>
                    <Text style={[styles.infoLabel, { color: colors.muted }]}>محال إلى</Text>
                  </View>
                </>
              )}
            </View>

            {/* Notes/Updates */}
            {complaint.notes.length > 0 && (
              <View style={[styles.notesCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.notesTitle, { color: colors.foreground }]}>تحديثات الشكوى</Text>
                {complaint.notes.map((note, index) => (
                  <View key={index} style={[styles.noteItem, { borderRightColor: colors.primary }]}>
                    <Text style={[styles.noteText, { color: colors.foreground }]}>{note}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Last Updated */}
            <Text style={[styles.lastUpdated, { color: colors.muted }]}>
              آخر تحديث: {formatDate(complaint.updatedAt)}
            </Text>
          </View>
        )}

        {/* Submit New Complaint */}
        <View style={[styles.newComplaintCard, { backgroundColor: colors.primary + "08", borderColor: colors.primary + "20" }]}>
          <Text style={[styles.newComplaintTitle, { color: colors.foreground }]}>لديك شكوى جديدة؟</Text>
          <TouchableOpacity
            style={[styles.newComplaintBtn, { backgroundColor: colors.accent }]}
            onPress={() => router.push("/complaint/submit")}
            activeOpacity={0.8}
          >
            <IconSymbol name="plus" size={18} color="#FFFFFF" />
            <Text style={styles.newComplaintBtnText}>تقديم شكوى جديدة</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
    marginRight: 8,
  },
  headerSpacer: {
    width: 30,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  searchCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    gap: 12,
  },
  searchTitle: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "right",
  },
  searchSubtitle: {
    fontSize: 13,
    textAlign: "right",
    lineHeight: 20,
  },
  searchRow: {
    flexDirection: "row-reverse",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  searchBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 24,
  },
  loadingText: {
    fontSize: 15,
  },
  notFoundCard: {
    borderRadius: 16,
    padding: 32,
    borderWidth: 1,
    alignItems: "center",
    gap: 12,
  },
  notFoundTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  notFoundSubtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  complaintContainer: {
    gap: 12,
  },
  statusBanner: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statusBadge: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  trackingNum: {
    fontSize: 15,
    fontWeight: "700",
  },
  infoCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  infoTitle: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: 4,
  },
  infoRow: {
    gap: 4,
    alignItems: "flex-end",
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  infoValue: {
    fontSize: 14,
    textAlign: "right",
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  notesCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  notesTitle: {
    fontSize: 15,
    fontWeight: "700",
    textAlign: "right",
  },
  noteItem: {
    borderRightWidth: 3,
    paddingRight: 12,
    paddingVertical: 4,
  },
  noteText: {
    fontSize: 14,
    textAlign: "right",
    lineHeight: 20,
  },
  lastUpdated: {
    fontSize: 12,
    textAlign: "right",
  },
  newComplaintCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  newComplaintTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  newComplaintBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  newComplaintBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
