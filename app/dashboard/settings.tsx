import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { setLoggedIn } from "@/lib/storage";

export default function SettingsScreen() {
  const colors = useColors();

  const handleLogout = () => {
    Alert.alert(
      "تسجيل الخروج",
      "هل أنت متأكد من تسجيل الخروج؟",
      [
        { text: "إلغاء", style: "cancel" },
        {
          text: "تسجيل الخروج",
          style: "destructive",
          onPress: async () => {
            await setLoggedIn(false);
            router.replace("/");
          },
        },
      ]
    );
  };

  const settingsSections = [
    {
      title: "الحساب",
      items: [
        { icon: "person.fill", label: "الملف الشخصي", subtitle: "محمد عبدالله الرشيد", action: () => {} },
        { icon: "lock.fill", label: "تغيير كلمة المرور", subtitle: "آخر تغيير منذ 3 أشهر", action: () => {} },
        { icon: "bell.fill", label: "الإشعارات", subtitle: "تفعيل إشعارات الشكاوى", action: () => {} },
      ],
    },
    {
      title: "التطبيق",
      items: [
        { icon: "moon.fill", label: "المظهر", subtitle: "الوضع الفاتح", action: () => {} },
        { icon: "globe", label: "اللغة", subtitle: "العربية", action: () => {} },
        { icon: "info.circle.fill", label: "حول التطبيق", subtitle: "الإصدار 1.0.0", action: () => {} },
      ],
    },
    {
      title: "الدعم",
      items: [
        { icon: "envelope.fill", label: "تواصل معنا", subtitle: "support@kaljibreen.gov", action: () => {} },
        { icon: "doc.text.fill", label: "سياسة الخصوصية", subtitle: "اقرأ سياسة الخصوصية", action: () => {} },
      ],
    },
  ];

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>الإعدادات</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.primary }]}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>مع</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>محمد عبدالله الرشيد</Text>
            <Text style={styles.profileRole}>رئيس البلدية</Text>
            <Text style={styles.profileEmail}>m.rashid@kaljibreen.gov</Text>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sIndex) => (
          <View key={sIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.muted }]}>{section.title}</Text>
            <View style={[styles.sectionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {section.items.map((item, iIndex) => (
                <TouchableOpacity
                  key={iIndex}
                  style={[
                    styles.settingItem,
                    iIndex < section.items.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                  ]}
                  onPress={item.action}
                  activeOpacity={0.7}
                >
                  <IconSymbol name="chevron.left" size={16} color={colors.muted} />
                  <View style={styles.settingContent}>
                    <Text style={[styles.settingSubtitle, { color: colors.muted }]}>{item.subtitle}</Text>
                    <Text style={[styles.settingLabel, { color: colors.foreground }]}>{item.label}</Text>
                  </View>
                  <View style={[styles.settingIcon, { backgroundColor: colors.primary + "15" }]}>
                    <IconSymbol name={item.icon} size={18} color={colors.primary} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: colors.error + "10", borderColor: colors.error + "30" }]}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Text style={[styles.logoutText, { color: colors.error }]}>تسجيل الخروج</Text>
          <IconSymbol name="lock.fill" size={18} color={colors.error} />
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.muted }]}>
          نظام إدارة بلدية كلجبرين • الإصدار 1.0.0
        </Text>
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
    gap: 10,
  },
  backBtn: { padding: 4 },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: "700", textAlign: "right" },
  headerSpacer: { width: 30 },
  scrollView: { flex: 1 },
  scrollContent: { padding: 16, gap: 16 },
  profileCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row-reverse",
    gap: 16,
    alignItems: "center",
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  profileInfo: { flex: 1, alignItems: "flex-end", gap: 2 },
  profileName: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  profileRole: { color: "rgba(255,255,255,0.8)", fontSize: 14, fontWeight: "600" },
  profileEmail: { color: "rgba(255,255,255,0.7)", fontSize: 12 },
  section: { gap: 8 },
  sectionTitle: { fontSize: 12, fontWeight: "700", textAlign: "right", paddingHorizontal: 4, textTransform: "uppercase" },
  sectionCard: { borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  settingItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  settingIcon: { width: 38, height: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  settingContent: { flex: 1, alignItems: "flex-end", gap: 2 },
  settingLabel: { fontSize: 15, fontWeight: "600" },
  settingSubtitle: { fontSize: 12 },
  logoutBtn: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  logoutText: { fontSize: 16, fontWeight: "700" },
  version: { textAlign: "center", fontSize: 12, marginBottom: 8 },
});
