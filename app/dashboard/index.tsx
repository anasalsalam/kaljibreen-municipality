import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getComplaints, getProjects, getLetters, setLoggedIn, type Complaint, type Project, type Letter } from "@/lib/storage";

export default function DashboardScreen() {
  const colors = useColors();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [letters, setLetters] = useState<Letter[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [c, p, l] = await Promise.all([getComplaints(), getProjects(), getLetters()]);
    setComplaints(c);
    setProjects(p);
    setLetters(l);
  };

  const handleLogout = async () => {
    await setLoggedIn(false);
    router.replace("/");
  };

  const newComplaints = complaints.filter((c) => c.status === "جديدة").length;
  const inProgressComplaints = complaints.filter((c) => c.status === "قيد المعالجة").length;
  const completedComplaints = complaints.filter((c) => c.status === "مكتملة").length;
  const activeProjects = projects.filter((p) => p.status === "قيد التنفيذ").length;
  const unreadLetters = letters.filter((l) => !l.isRead).length;

  const stats = [
    { label: "شكاوى جديدة", value: newComplaints, icon: "exclamationmark.circle.fill", color: "#3B82F6", route: "/dashboard/complaints" },
    { label: "قيد المعالجة", value: inProgressComplaints, icon: "arrow.clockwise", color: "#F59E0B", route: "/dashboard/complaints" },
    { label: "مكتملة", value: completedComplaints, icon: "checkmark.circle.fill", color: "#10B981", route: "/dashboard/complaints" },
    { label: "مشاريع نشطة", value: activeProjects, icon: "hammer.fill", color: "#8B5CF6", route: "/dashboard/projects" },
    { label: "مراسلات غير مقروءة", value: unreadLetters, icon: "envelope.fill", color: "#EF4444", route: "/dashboard/letters" },
    { label: "إجمالي الشكاوى", value: complaints.length, icon: "list.bullet", color: colors.primary, route: "/dashboard/complaints" },
  ];

  const menuItems = [
    { icon: "exclamationmark.circle.fill", title: "إدارة الشكاوى", subtitle: `${complaints.length} شكوى`, color: "#3B82F6", route: "/dashboard/complaints" },
    { icon: "hammer.fill", title: "المشاريع", subtitle: `${projects.length} مشروع`, color: "#8B5CF6", route: "/dashboard/projects" },
    { icon: "envelope.fill", title: "المراسلات", subtitle: `${letters.length} مراسلة`, color: "#EF4444", route: "/dashboard/letters" },
    { icon: "person.2.fill", title: "الموظفون", subtitle: "إدارة الموارد البشرية", color: "#059669", route: "/dashboard/employees" },
    { icon: "dollarsign.circle.fill", title: "الميزانية والمالية", subtitle: "إدارة الميزانية", color: "#D97706", route: "/dashboard/budget" },
    { icon: "gear", title: "الإعدادات", subtitle: "إعدادات الحساب", color: colors.muted, route: "/dashboard/settings" },
  ];

  const recentComplaints = complaints.slice(0, 3);

  const STATUS_COLORS: Record<string, string> = {
    "جديدة": "#3B82F6",
    "قيد المعالجة": "#F59E0B",
    "مكتملة": "#10B981",
    "مرفوضة": "#EF4444",
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <IconSymbol name="lock.fill" size={18} color="rgba(255,255,255,0.8)" />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerGreeting}>مرحباً بك</Text>
          <Text style={styles.headerTitle}>لوحة التحكم</Text>
          <Text style={styles.headerSubtitle}>بلدية كلجبرين</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => router.push(stat.route as any)}
              activeOpacity={0.7}
            >
              <View style={[styles.statIcon, { backgroundColor: stat.color + "15" }]}>
                <IconSymbol name={stat.icon} size={22} color={stat.color} />
              </View>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Menu */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>الخدمات الإدارية</Text>
          <View style={styles.menuGrid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.menuCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.7}
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color + "15" }]}>
                  <IconSymbol name={item.icon} size={26} color={item.color} />
                </View>
                <Text style={[styles.menuTitle, { color: colors.foreground }]}>{item.title}</Text>
                <Text style={[styles.menuSubtitle, { color: colors.muted }]}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Complaints */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TouchableOpacity onPress={() => router.push("/dashboard/complaints" as any)}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>عرض الكل</Text>
            </TouchableOpacity>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>أحدث الشكاوى</Text>
          </View>
          {recentComplaints.map((complaint) => (
            <TouchableOpacity
              key={complaint.id}
              style={[styles.complaintCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => router.push({ pathname: "/dashboard/complaint-detail", params: { id: complaint.id } } as any)}
              activeOpacity={0.7}
            >
              <View style={styles.complaintRight}>
                <Text style={[styles.complaintSubject, { color: colors.foreground }]}>{complaint.subject}</Text>
                <Text style={[styles.complaintMeta, { color: colors.muted }]}>
                  {complaint.category} • {complaint.location}
                </Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[complaint.status] + "20" }]}>
                <Text style={[styles.statusText, { color: STATUS_COLORS[complaint.status] }]}>
                  {complaint.status}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  logoutBtn: {
    padding: 8,
    marginTop: 4,
  },
  headerText: {
    alignItems: "flex-end",
  },
  headerGreeting: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 2,
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 20,
  },
  statsGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 10,
  },
  statCard: {
    width: "31%",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    alignItems: "flex-end",
    gap: 6,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 11,
    textAlign: "right",
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
  },
  menuGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 12,
  },
  menuCard: {
    width: "47%",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    alignItems: "flex-end",
    gap: 8,
  },
  menuIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
  },
  menuSubtitle: {
    fontSize: 12,
    textAlign: "right",
  },
  complaintCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  complaintRight: {
    flex: 1,
    gap: 4,
    alignItems: "flex-end",
  },
  complaintSubject: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  complaintMeta: {
    fontSize: 12,
    textAlign: "right",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
