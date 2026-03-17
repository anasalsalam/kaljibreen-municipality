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
import { getEmployees, type Employee } from "@/lib/storage";

const STATUS_COLORS: Record<string, string> = {
  "نشط": "#10B981",
  "إجازة": "#F59E0B",
  "غير نشط": "#EF4444",
};

export default function EmployeesScreen() {
  const colors = useColors();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filtered, setFiltered] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    if (search.trim()) {
      setFiltered(
        employees.filter(
          (e) =>
            e.name.includes(search) ||
            e.position.includes(search) ||
            e.department.includes(search)
        )
      );
    } else {
      setFiltered(employees);
    }
  }, [employees, search]);

  const loadEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  const formatSalary = (salary: number) => {
    return salary.toLocaleString("ar-SA") + " ريال";
  };

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    return parts.length >= 2 ? parts[0][0] + parts[1][0] : parts[0].substring(0, 2);
  };

  const DEPT_COLORS = [
    "#3B82F6", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#EC4899",
  ];

  const getDeptColor = (dept: string) => {
    const index = dept.charCodeAt(0) % DEPT_COLORS.length;
    return DEPT_COLORS[index];
  };

  // Employee Detail View
  if (selectedEmployee) {
    const statusColor = STATUS_COLORS[selectedEmployee.status] || colors.muted;
    const deptColor = getDeptColor(selectedEmployee.department);

    return (
      <ScreenContainer>
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={() => setSelectedEmployee(null)} style={styles.backBtn}>
            <IconSymbol name="arrow.right" size={22} color={colors.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>ملف الموظف</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + "20" }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{selectedEmployee.status}</Text>
          </View>
        </View>
        <FlatList
          data={[selectedEmployee]}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.detailContent}
          renderItem={() => (
            <View style={styles.detailContainer}>
              {/* Profile Card */}
              <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.avatar, { backgroundColor: deptColor }]}>
                  <Text style={styles.avatarText}>{getInitials(selectedEmployee.name)}</Text>
                </View>
                <Text style={[styles.empName, { color: colors.foreground }]}>{selectedEmployee.name}</Text>
                <Text style={[styles.empPosition, { color: colors.primary }]}>{selectedEmployee.position}</Text>
                <View style={[styles.deptBadge, { backgroundColor: deptColor + "15" }]}>
                  <Text style={[styles.deptText, { color: deptColor }]}>{selectedEmployee.department}</Text>
                </View>
              </View>

              {/* Info Card */}
              <View style={[styles.infoCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.cardTitle, { color: colors.foreground }]}>البيانات الشخصية</Text>
                <DetailRow label="رقم الهوية" value={selectedEmployee.nationalId} colors={colors} />
                <DetailRow label="تاريخ الالتحاق" value={selectedEmployee.joinDate} colors={colors} />
                <DetailRow label="رقم الهاتف" value={selectedEmployee.phone} colors={colors} />
                <DetailRow label="البريد الإلكتروني" value={selectedEmployee.email} colors={colors} />
              </View>

              {/* Salary Card */}
              <View style={[styles.salaryCard, { backgroundColor: colors.primary + "08", borderColor: colors.primary + "30" }]}>
                <Text style={[styles.salaryLabel, { color: colors.muted }]}>الراتب الشهري</Text>
                <Text style={[styles.salaryValue, { color: colors.primary }]}>{formatSalary(selectedEmployee.salary)}</Text>
              </View>
            </View>
          )}
        />
      </ScreenContainer>
    );
  }

  const renderEmployee = ({ item }: { item: Employee }) => {
    const statusColor = STATUS_COLORS[item.status] || colors.muted;
    const deptColor = getDeptColor(item.department);

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={() => setSelectedEmployee(item)}
        activeOpacity={0.7}
      >
        <View style={[styles.avatarSmall, { backgroundColor: deptColor }]}>
          <Text style={styles.avatarSmallText}>{getInitials(item.name)}</Text>
        </View>
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <View style={[styles.statusBadge, { backgroundColor: statusColor + "20" }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
            </View>
            <Text style={[styles.empNameSmall, { color: colors.foreground }]}>{item.name}</Text>
          </View>
          <Text style={[styles.positionText, { color: colors.primary }]}>{item.position}</Text>
          <Text style={[styles.deptSmall, { color: colors.muted }]}>{item.department}</Text>
        </View>
        <IconSymbol name="chevron.left" size={16} color={colors.muted} />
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
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>الموظفون</Text>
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
            placeholder="بحث بالاسم أو المنصب أو القسم..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
            textAlign="right"
          />
        </View>
      </View>

      {/* Stats */}
      <View style={[styles.statsRow, { borderBottomColor: colors.border }]}>
        {Object.entries(STATUS_COLORS).map(([status, color]) => (
          <View key={status} style={styles.statItem}>
            <Text style={[styles.statNum, { color }]}>
              {employees.filter((e) => e.status === status).length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>{status}</Text>
          </View>
        ))}
      </View>

      {/* Employees List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderEmployee}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="person.2.fill" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>لا يوجد موظفون</Text>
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
  statsRow: {
    flexDirection: "row-reverse",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    justifyContent: "space-around",
  },
  statItem: { alignItems: "center", gap: 2 },
  statNum: { fontSize: 20, fontWeight: "800" },
  statLabel: { fontSize: 11 },
  listContent: { padding: 16, gap: 10 },
  card: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },
  avatarSmall: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarSmallText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
  cardContent: { flex: 1, gap: 3, alignItems: "flex-end" },
  cardHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", width: "100%" },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: "700" },
  empNameSmall: { fontSize: 15, fontWeight: "700" },
  positionText: { fontSize: 13, fontWeight: "600", textAlign: "right" },
  deptSmall: { fontSize: 12, textAlign: "right" },
  emptyContainer: { alignItems: "center", paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 16 },
  // Detail styles
  detailContent: { padding: 16, gap: 14 },
  detailContainer: { gap: 14 },
  profileCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  avatarText: { color: "#FFFFFF", fontSize: 28, fontWeight: "800" },
  empName: { fontSize: 20, fontWeight: "800" },
  empPosition: { fontSize: 15, fontWeight: "600" },
  deptBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  deptText: { fontSize: 13, fontWeight: "600" },
  infoCard: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  cardTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  detailRow: { gap: 2, alignItems: "flex-end" },
  detailLabel: { fontSize: 11, fontWeight: "600" },
  detailValue: { fontSize: 14, textAlign: "right" },
  salaryCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    alignItems: "center",
    gap: 6,
  },
  salaryLabel: { fontSize: 13 },
  salaryValue: { fontSize: 28, fontWeight: "800" },
});
