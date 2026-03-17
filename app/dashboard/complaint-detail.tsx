import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getComplaints, saveComplaint, type Complaint, type ComplaintStatus } from "@/lib/storage";

const STATUS_COLORS: Record<string, string> = {
  "جديدة": "#3B82F6",
  "قيد المعالجة": "#F59E0B",
  "مكتملة": "#10B981",
  "مرفوضة": "#EF4444",
};

const STATUSES: ComplaintStatus[] = ["جديدة", "قيد المعالجة", "مكتملة", "مرفوضة"];

export default function ComplaintDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [newNote, setNewNote] = useState("");
  const [showStatusPicker, setShowStatusPicker] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadComplaint();
  }, [id]);

  const loadComplaint = async () => {
    const all = await getComplaints();
    const found = all.find((c) => c.id === id);
    setComplaint(found || null);
  };

  const handleStatusChange = async (newStatus: ComplaintStatus) => {
    if (!complaint) return;
    setSaving(true);
    try {
      const updated = {
        ...complaint,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      };
      await saveComplaint(updated);
      setComplaint(updated);
      setShowStatusPicker(false);
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async () => {
    if (!complaint || !newNote.trim()) return;
    setSaving(true);
    try {
      const updated = {
        ...complaint,
        notes: [...complaint.notes, newNote.trim()],
        updatedAt: new Date().toISOString(),
      };
      await saveComplaint(updated);
      setComplaint(updated);
      setNewNote("");
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!complaint) {
    return (
      <ScreenContainer>
        <View style={styles.loadingContainer}>
          <Text style={{ color: "#6B7280" }}>جاري التحميل...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const statusColor = STATUS_COLORS[complaint.status] || colors.muted;

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>تفاصيل الشكوى</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + "20" }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{complaint.status}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tracking */}
        <View style={[styles.trackingBanner, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" }]}>
          <Text style={[styles.trackingNum, { color: colors.primary }]}>{complaint.trackingNumber}</Text>
          <Text style={[styles.trackingDate, { color: colors.muted }]}>تاريخ التقديم: {formatDate(complaint.createdAt)}</Text>
        </View>

        {/* Complaint Info */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>تفاصيل الشكوى</Text>
          <InfoRow label="الموضوع" value={complaint.subject} colors={colors} />
          <InfoRow label="الفئة" value={complaint.category} colors={colors} />
          <InfoRow label="الموقع" value={complaint.location} colors={colors} />
          <InfoRow label="الوصف" value={complaint.description} colors={colors} />
          {complaint.assignedTo && <InfoRow label="محال إلى" value={complaint.assignedTo} colors={colors} />}
        </View>

        {/* Submitter Info */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>بيانات المقدم</Text>
          <InfoRow label="الاسم" value={complaint.submitterName} colors={colors} />
          <InfoRow label="الهاتف" value={complaint.submitterPhone} colors={colors} />
          {complaint.submitterEmail && <InfoRow label="البريد الإلكتروني" value={complaint.submitterEmail} colors={colors} />}
        </View>

        {/* Status Update */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>تحديث الحالة</Text>
          <TouchableOpacity
            style={[styles.statusSelector, { backgroundColor: statusColor + "15", borderColor: statusColor + "40" }]}
            onPress={() => setShowStatusPicker(!showStatusPicker)}
          >
            <IconSymbol name={showStatusPicker ? "chevron.right" : "chevron.left"} size={16} color={statusColor} />
            <Text style={[styles.statusSelectorText, { color: statusColor }]}>{complaint.status}</Text>
          </TouchableOpacity>
          {showStatusPicker && (
            <View style={[styles.statusOptions, { borderColor: colors.border }]}>
              {STATUSES.map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.statusOption, { borderBottomColor: colors.border }]}
                  onPress={() => handleStatusChange(s)}
                >
                  <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[s] }]} />
                  <Text style={[styles.statusOptionText, { color: colors.foreground }]}>{s}</Text>
                  {complaint.status === s && (
                    <IconSymbol name="checkmark" size={16} color={STATUS_COLORS[s]} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Notes */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>الملاحظات والتحديثات</Text>
          {complaint.notes.length === 0 ? (
            <Text style={[styles.noNotes, { color: colors.muted }]}>لا توجد ملاحظات بعد</Text>
          ) : (
            complaint.notes.map((note, index) => (
              <View key={index} style={[styles.noteItem, { borderRightColor: colors.primary }]}>
                <Text style={[styles.noteText, { color: colors.foreground }]}>{note}</Text>
              </View>
            ))
          )}
          <View style={styles.addNoteRow}>
            <TextInput
              style={[styles.noteInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أضف ملاحظة..."
              placeholderTextColor={colors.muted}
              value={newNote}
              onChangeText={setNewNote}
              textAlign="right"
              multiline
            />
            <TouchableOpacity
              style={[styles.addNoteBtn, { backgroundColor: colors.primary }]}
              onPress={handleAddNote}
              disabled={saving || !newNote.trim()}
            >
              <IconSymbol name="plus" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Last Updated */}
        <Text style={[styles.lastUpdated, { color: colors.muted }]}>
          آخر تحديث: {formatDate(complaint.updatedAt)}
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}

function InfoRow({ label, value, colors }: { label: string; value: string; colors: any }) {
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.infoLabel, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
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
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "700" },
  scrollView: { flex: 1 },
  scrollContent: { padding: 16, gap: 14 },
  trackingBanner: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    alignItems: "flex-end",
    gap: 4,
  },
  trackingNum: { fontSize: 18, fontWeight: "800" },
  trackingDate: { fontSize: 12 },
  card: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  cardTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  infoRow: { gap: 2, alignItems: "flex-end" },
  infoLabel: { fontSize: 11, fontWeight: "600" },
  infoValue: { fontSize: 14, textAlign: "right", lineHeight: 20 },
  statusSelector: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  statusSelectorText: { fontSize: 15, fontWeight: "700" },
  statusOptions: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: "hidden",
  },
  statusOption: {
    flexDirection: "row-reverse",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    gap: 10,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  statusOptionText: { flex: 1, fontSize: 14, textAlign: "right" },
  noNotes: { fontSize: 14, textAlign: "right" },
  noteItem: { borderRightWidth: 3, paddingRight: 12, paddingVertical: 4 },
  noteText: { fontSize: 14, textAlign: "right", lineHeight: 20 },
  addNoteRow: { flexDirection: "row-reverse", gap: 10, alignItems: "flex-end" },
  noteInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    minHeight: 44,
  },
  addNoteBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  lastUpdated: { fontSize: 12, textAlign: "right", marginBottom: 8 },
});
