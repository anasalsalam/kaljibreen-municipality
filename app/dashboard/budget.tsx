import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getProjects, type Project } from "@/lib/storage";

const BUDGET_CATEGORIES = [
  { name: "البنية التحتية", budget: 13000000, spent: 6450000, color: "#3B82F6", icon: "hammer.fill" },
  { name: "الحدائق والمساحات", budget: 2000000, spent: 300000, color: "#10B981", icon: "leaf.fill" },
  { name: "الكهرباء والإضاءة", budget: 3500000, spent: 3400000, color: "#F59E0B", icon: "bolt.fill" },
  { name: "الصرف الصحي", budget: 5000000, spent: 3250000, color: "#8B5CF6", icon: "drop.fill" },
  { name: "الطرق والرصف", budget: 8000000, spent: 3200000, color: "#EF4444", icon: "road.lanes" },
  { name: "الخدمات الصحية", budget: 1500000, spent: 800000, color: "#EC4899", icon: "cross.fill" },
];

const TRANSACTIONS = [
  { id: "1", desc: "صرف رواتب شهر مارس", amount: -850000, date: "2026-03-15", type: "مصروف", category: "رواتب" },
  { id: "2", desc: "مستحقات مقاول الطرق", amount: -450000, date: "2026-03-12", type: "مصروف", category: "مشاريع" },
  { id: "3", desc: "تحويل ميزانية ربع سنوي", amount: 5000000, date: "2026-03-01", type: "إيراد", category: "تمويل حكومي" },
  { id: "4", desc: "شراء معدات صيانة", amount: -120000, date: "2026-03-10", type: "مصروف", category: "معدات" },
  { id: "5", desc: "رسوم تراخيص البناء", amount: 85000, date: "2026-03-08", type: "إيراد", category: "رسوم" },
  { id: "6", desc: "مستلزمات مكتبية", amount: -15000, date: "2026-03-05", type: "مصروف", category: "إدارية" },
];

export default function BudgetScreen() {
  const colors = useColors();
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "categories" | "transactions">("overview");

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const totalBudget = BUDGET_CATEGORIES.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = BUDGET_CATEGORIES.reduce((sum, c) => sum + c.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const spentPercent = Math.round((totalSpent / totalBudget) * 100);

  const formatCurrency = (amount: number) => {
    const abs = Math.abs(amount);
    if (abs >= 1000000) {
      return (abs / 1000000).toFixed(1) + " م ريال";
    }
    if (abs >= 1000) {
      return (abs / 1000).toFixed(0) + " ألف ريال";
    }
    return abs.toLocaleString("ar-SA") + " ريال";
  };

  const tabs = [
    { id: "overview", label: "نظرة عامة" },
    { id: "categories", label: "الفئات" },
    { id: "transactions", label: "المعاملات" },
  ];

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <IconSymbol name="arrow.right" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>الميزانية والمالية</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsContainer, { borderBottomColor: colors.border }]}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTab === tab.id && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
            ]}
            onPress={() => setActiveTab(tab.id as any)}
          >
            <Text style={[styles.tabText, { color: activeTab === tab.id ? colors.primary : colors.muted }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "overview" && (
          <View style={styles.tabContent}>
            {/* Main Budget Card */}
            <View style={[styles.mainBudgetCard, { backgroundColor: colors.primary }]}>
              <Text style={styles.mainBudgetLabel}>إجمالي الميزانية السنوية</Text>
              <Text style={styles.mainBudgetValue}>{formatCurrency(totalBudget)}</Text>
              <View style={styles.budgetProgress}>
                <View style={[styles.budgetProgressBar, { backgroundColor: "rgba(255,255,255,0.3)" }]}>
                  <View
                    style={[
                      styles.budgetProgressFill,
                      { width: `${spentPercent}%` as any, backgroundColor: "#FFFFFF" },
                    ]}
                  />
                </View>
                <Text style={styles.budgetProgressText}>{spentPercent}% مصروف</Text>
              </View>
            </View>

            {/* Summary Cards */}
            <View style={styles.summaryRow}>
              <View style={[styles.summaryCard, { backgroundColor: colors.error + "10", borderColor: colors.error + "30" }]}>
                <IconSymbol name="arrow.down" size={20} color={colors.error} />
                <Text style={[styles.summaryValue, { color: colors.error }]}>{formatCurrency(totalSpent)}</Text>
                <Text style={[styles.summaryLabel, { color: colors.muted }]}>إجمالي المصروف</Text>
              </View>
              <View style={[styles.summaryCard, { backgroundColor: colors.success + "10", borderColor: colors.success + "30" }]}>
                <IconSymbol name="arrow.up" size={20} color={colors.success} />
                <Text style={[styles.summaryValue, { color: colors.success }]}>{formatCurrency(totalRemaining)}</Text>
                <Text style={[styles.summaryLabel, { color: colors.muted }]}>المتبقي</Text>
              </View>
            </View>

            {/* Projects Budget Summary */}
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>ميزانية المشاريع</Text>
              {projects.map((project) => (
                <View key={project.id} style={styles.projectBudgetRow}>
                  <View style={styles.projectBudgetRight}>
                    <Text style={[styles.projectName, { color: colors.foreground }]}>{project.name}</Text>
                    <View style={[styles.progressBarSmall, { backgroundColor: colors.border }]}>
                      <View
                        style={[
                          styles.progressFillSmall,
                          {
                            width: `${Math.round((project.spent / project.budget) * 100)}%` as any,
                            backgroundColor: colors.primary,
                          },
                        ]}
                      />
                    </View>
                  </View>
                  <View style={styles.projectBudgetAmounts}>
                    <Text style={[styles.spentAmount, { color: colors.error }]}>{formatCurrency(project.spent)}</Text>
                    <Text style={[styles.budgetAmount, { color: colors.muted }]}>/ {formatCurrency(project.budget)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === "categories" && (
          <View style={styles.tabContent}>
            {BUDGET_CATEGORIES.map((cat, index) => {
              const percent = Math.round((cat.spent / cat.budget) * 100);
              return (
                <View key={index} style={[styles.catCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <View style={styles.catHeader}>
                    <View style={styles.catAmounts}>
                      <Text style={[styles.catSpent, { color: colors.error }]}>{formatCurrency(cat.spent)}</Text>
                      <Text style={[styles.catBudget, { color: colors.muted }]}>من {formatCurrency(cat.budget)}</Text>
                    </View>
                    <View style={styles.catTitleRow}>
                      <Text style={[styles.catName, { color: colors.foreground }]}>{cat.name}</Text>
                      <View style={[styles.catIcon, { backgroundColor: cat.color + "15" }]}>
                        <IconSymbol name={cat.icon} size={20} color={cat.color} />
                      </View>
                    </View>
                  </View>
                  <View style={[styles.catProgressBar, { backgroundColor: colors.border }]}>
                    <View
                      style={[
                        styles.catProgressFill,
                        { width: `${percent}%` as any, backgroundColor: cat.color },
                      ]}
                    />
                  </View>
                  <Text style={[styles.catPercent, { color: cat.color }]}>{percent}%</Text>
                </View>
              );
            })}
          </View>
        )}

        {activeTab === "transactions" && (
          <View style={styles.tabContent}>
            {TRANSACTIONS.map((tx) => (
              <View key={tx.id} style={[styles.txCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[
                  styles.txAmount,
                  { backgroundColor: (tx.amount > 0 ? colors.success : colors.error) + "15" },
                ]}>
                  <Text style={[styles.txAmountText, { color: tx.amount > 0 ? colors.success : colors.error }]}>
                    {tx.amount > 0 ? "+" : ""}{formatCurrency(tx.amount)}
                  </Text>
                </View>
                <View style={styles.txContent}>
                  <Text style={[styles.txDesc, { color: colors.foreground }]}>{tx.desc}</Text>
                  <View style={styles.txMeta}>
                    <Text style={[styles.txDate, { color: colors.muted }]}>{tx.date}</Text>
                    <View style={styles.dot} />
                    <Text style={[styles.txCategory, { color: colors.muted }]}>{tx.category}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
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
  tabsContainer: {
    flexDirection: "row-reverse",
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabText: { fontSize: 14, fontWeight: "600" },
  scrollView: { flex: 1 },
  scrollContent: { padding: 16 },
  tabContent: { gap: 14 },
  mainBudgetCard: {
    borderRadius: 20,
    padding: 24,
    gap: 12,
    alignItems: "flex-end",
  },
  mainBudgetLabel: { color: "rgba(255,255,255,0.8)", fontSize: 14 },
  mainBudgetValue: { color: "#FFFFFF", fontSize: 28, fontWeight: "800" },
  budgetProgress: { width: "100%", gap: 8 },
  budgetProgressBar: { height: 8, borderRadius: 4, overflow: "hidden" },
  budgetProgressFill: { height: 8, borderRadius: 4 },
  budgetProgressText: { color: "rgba(255,255,255,0.8)", fontSize: 13, textAlign: "right" },
  summaryRow: { flexDirection: "row-reverse", gap: 12 },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    alignItems: "center",
    gap: 6,
  },
  summaryValue: { fontSize: 16, fontWeight: "800" },
  summaryLabel: { fontSize: 12 },
  card: { borderRadius: 16, padding: 16, borderWidth: 1, gap: 14 },
  cardTitle: { fontSize: 15, fontWeight: "700", textAlign: "right" },
  projectBudgetRow: { flexDirection: "row-reverse", gap: 12, alignItems: "center" },
  projectBudgetRight: { flex: 1, gap: 6 },
  projectName: { fontSize: 13, textAlign: "right" },
  progressBarSmall: { height: 6, borderRadius: 3, overflow: "hidden" },
  progressFillSmall: { height: 6, borderRadius: 3 },
  projectBudgetAmounts: { alignItems: "flex-end" },
  spentAmount: { fontSize: 12, fontWeight: "700" },
  budgetAmount: { fontSize: 11 },
  catCard: { borderRadius: 14, padding: 14, borderWidth: 1, gap: 10 },
  catHeader: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-start" },
  catTitleRow: { flexDirection: "row-reverse", alignItems: "center", gap: 8 },
  catIcon: { width: 36, height: 36, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  catName: { fontSize: 14, fontWeight: "700" },
  catAmounts: { alignItems: "flex-end" },
  catSpent: { fontSize: 14, fontWeight: "700" },
  catBudget: { fontSize: 12 },
  catProgressBar: { height: 8, borderRadius: 4, overflow: "hidden" },
  catProgressFill: { height: 8, borderRadius: 4 },
  catPercent: { fontSize: 12, fontWeight: "700", textAlign: "right" },
  txCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    flexDirection: "row-reverse",
    gap: 12,
    alignItems: "center",
  },
  txAmount: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  txAmountText: { fontSize: 13, fontWeight: "800" },
  txContent: { flex: 1, gap: 4, alignItems: "flex-end" },
  txDesc: { fontSize: 14, fontWeight: "600", textAlign: "right" },
  txMeta: { flexDirection: "row-reverse", gap: 6, alignItems: "center" },
  txDate: { fontSize: 12 },
  txCategory: { fontSize: 12 },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: "#9CA3AF" },
});
