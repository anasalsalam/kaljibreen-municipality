import {
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { saveComplaint, generateTrackingNumber, type ComplaintCategory } from "@/lib/storage";

const CATEGORIES: ComplaintCategory[] = [
  "أعطال كهرباء",
  "تسرب مياه",
  "تراكم نفايات",
  "أضرار الطرق",
  "الإضاءة العامة",
  "الخدمات الصحية",
  "أخرى",
];

export default function SubmitComplaintScreen() {
  const colors = useColors();
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState<ComplaintCategory | "">("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const handleSubmit = async () => {
    if (!subject || !category || !location || !description || !name || !phone) {
      Alert.alert("خطأ", "يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    setLoading(true);
    try {
      const trackingNumber = generateTrackingNumber();
      const now = new Date().toISOString();

      await saveComplaint({
        id: Date.now().toString(),
        trackingNumber,
        subject,
        category: category as ComplaintCategory,
        location,
        description,
        submitterName: name,
        submitterPhone: phone,
        submitterEmail: email,
        status: "جديدة",
        createdAt: now,
        updatedAt: now,
        notes: [],
      });

      router.push({
        pathname: "/complaint/success" as any,
        params: { trackingNumber },
      });
    } catch {
      Alert.alert("خطأ", "حدث خطأ أثناء تقديم الشكوى، يرجى المحاولة مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>تقديم شكوى أو بلاغ</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          يرجى ملء النموذج أدناه بتفاصيل شكواك. سيتم معالجتها من قبل الجهات المختصة
        </Text>

        {/* Complaint Details */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>تفاصيل الشكوى</Text>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              موضوع الشكوى <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل موضوع الشكوى"
              placeholderTextColor={colors.muted}
              value={subject}
              onChangeText={setSubject}
              textAlign="right"
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              الفئة <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TouchableOpacity
              style={[styles.select, { backgroundColor: colors.background, borderColor: colors.border }]}
              onPress={() => setShowCategories(!showCategories)}
            >
              <IconSymbol name={showCategories ? "chevron.right" : "chevron.left"} size={18} color={colors.muted} />
              <Text style={[styles.selectText, { color: category ? colors.foreground : colors.muted }]}>
                {category || "اختر الفئة"}
              </Text>
            </TouchableOpacity>
            {showCategories && (
              <View style={[styles.dropdown, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.dropdownItem, { borderBottomColor: colors.border }]}
                    onPress={() => {
                      setCategory(cat);
                      setShowCategories(false);
                    }}
                  >
                    <Text style={[styles.dropdownText, { color: colors.foreground }]}>{cat}</Text>
                    {category === cat && (
                      <IconSymbol name="checkmark" size={16} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              الموقع <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل موقع المشكلة"
              placeholderTextColor={colors.muted}
              value={location}
              onChangeText={setLocation}
              textAlign="right"
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              الوصف <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TextInput
              style={[styles.textarea, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل وصفاً تفصيلياً للمشكلة"
              placeholderTextColor={colors.muted}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              textAlign="right"
            />
          </View>
        </View>

        {/* Submitter Info */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>بيانات المقدم</Text>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              الاسم <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل اسمك الكامل"
              placeholderTextColor={colors.muted}
              value={name}
              onChangeText={setName}
              textAlign="right"
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              رقم الهاتف <Text style={{ color: colors.error }}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل رقم هاتفك"
              placeholderTextColor={colors.muted}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              textAlign="right"
            />
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>البريد الإلكتروني</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.foreground }]}
              placeholder="أدخل بريدك الإلكتروني"
              placeholderTextColor={colors.muted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              textAlign="right"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Info Note */}
        <View style={[styles.infoNote, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" }]}>
          <IconSymbol name="info.circle.fill" size={18} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.primary }]}>
            سيتم معالجة شكواك من قبل الجهات المختصة. ستتلقى رقم تتبع لمتابعة حالة شكواك
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: loading ? colors.muted : colors.primary }]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitBtnText}>{loading ? "جاري التقديم..." : "تقديم الشكوى"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()} style={styles.cancelBtn}>
          <Text style={[styles.cancelBtnText, { color: colors.muted }]}>إلغاء</Text>
        </TouchableOpacity>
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
  subtitle: {
    fontSize: 14,
    textAlign: "right",
    lineHeight: 22,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    gap: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "right",
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    lineHeight: 22,
  },
  textarea: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    minHeight: 100,
    lineHeight: 22,
  },
  select: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectText: {
    fontSize: 15,
  },
  dropdown: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownText: {
    fontSize: 15,
  },
  infoNote: {
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    flexDirection: "row-reverse",
    gap: 10,
    alignItems: "flex-start",
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    textAlign: "right",
    lineHeight: 20,
  },
  submitBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  cancelBtn: {
    alignItems: "center",
    paddingVertical: 12,
    marginBottom: 8,
  },
  cancelBtnText: {
    fontSize: 15,
  },
});
