import { ScrollView, Text, View, TouchableOpacity, Image, I18nManager } from "react-native";
import { router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { StyleSheet } from "react-native";

// Enable RTL
I18nManager.forceRTL(true);

export default function HomeScreen() {
  const colors = useColors();

  const citizenServices = [
    {
      icon: "exclamationmark.circle.fill",
      title: "تقديم شكوى أو بلاغ",
      description: "قدم شكواك عن أي مشكلة في الخدمات البلدية",
      route: "/complaint/submit",
      color: colors.accent,
    },
    {
      icon: "magnifyingglass",
      title: "تتبع شكواك",
      description: "تابع حالة شكواك باستخدام رقم التتبع",
      route: "/complaint/track",
      color: colors.primary,
    },
  ];

  const features = [
    {
      icon: "checkmark.circle.fill",
      title: "تتبع المشاريع",
      description: "تتبع مشاريع البنية التحتية من التخطيط إلى التنفيذ",
    },
    {
      icon: "envelope.fill",
      title: "المراسلات الرقمية",
      description: "أرشفة وتنظيم المراسلات الرسمية",
    },
    {
      icon: "exclamationmark.circle.fill",
      title: "الشكاوى والبلاغات",
      description: "تقديم الشكاوى وتتبع حالتها برقم تتبع فريد",
    },
    {
      icon: "person.2.fill",
      title: "إدارة الموارد",
      description: "إدارة الموظفين والرواتب والميزانية",
    },
  ];

  return (
    <ScreenContainer containerClassName="bg-primary">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.primary }]}>
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <Image
                source={{ uri: "https://d2xsxph8kpxj0f.cloudfront.net/310519663445650677/nZKrXrRVFgN88nraZNJrix/municipality-icon-C9VaiGKbyNKq8MmuPHD57D.webp" }}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.headerText}>
              <Text style={[styles.headerTitle, { color: "#FFFFFF" }]}>بلدية كلجبرين</Text>
              <Text style={[styles.headerSubtitle, { color: "rgba(255,255,255,0.8)" }]}>
                نظام إداري متكامل للخدمات البلدية
              </Text>
            </View>
          </View>

          {/* Employee Login Button */}
          <TouchableOpacity
            style={[styles.employeeBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
            onPress={() => router.push("/auth/login" as any)}
          >
            <IconSymbol name="lock.fill" size={16} color="#FFFFFF" />
            <Text style={styles.employeeBtnText}>دخول الموظفين</Text>
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={[styles.mainContent, { backgroundColor: colors.background }]}>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={[styles.welcomeTitle, { color: colors.foreground }]}>
              مرحباً بك في نظام البلدية
            </Text>
            <Text style={[styles.welcomeDesc, { color: colors.muted }]}>
              نظام متطور لإدارة خدمات البلدية وتتبع المشاريع والشكاوى والمراسلات الرسمية
            </Text>
          </View>

          {/* Citizen Services */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>خدمات المواطنين</Text>
            <View style={styles.servicesGrid}>
              {citizenServices.map((service, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.serviceCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => router.push(service.route as any)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.serviceIconContainer, { backgroundColor: service.color + "20" }]}>
                    <IconSymbol name={service.icon} size={32} color={service.color} />
                  </View>
                  <Text style={[styles.serviceTitle, { color: colors.foreground }]}>{service.title}</Text>
                  <Text style={[styles.serviceDesc, { color: colors.muted }]}>{service.description}</Text>
                  <View style={[styles.serviceArrow, { backgroundColor: service.color }]}>
                    <IconSymbol name="arrow.left" size={16} color="#FFFFFF" />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Features Grid */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>مميزات النظام</Text>
            <View style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <View
                  key={index}
                  style={[styles.featureCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={[styles.featureIconContainer, { backgroundColor: colors.primary + "15" }]}>
                    <IconSymbol name={feature.icon} size={24} color={colors.primary} />
                  </View>
                  <Text style={[styles.featureTitle, { color: colors.foreground }]}>{feature.title}</Text>
                  <Text style={[styles.featureDesc, { color: colors.muted }]}>{feature.description}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Employee Login Section */}
          <View style={[styles.employeeSection, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" }]}>
            <Text style={[styles.employeeSectionTitle, { color: colors.foreground }]}>
              دخول الموظفين والإدارة
            </Text>
            <Text style={[styles.employeeSectionDesc, { color: colors.muted }]}>
              إذا كنت موظفاً في البلدية، يرجى تسجيل الدخول للوصول إلى لوحة التحكم
            </Text>
            <TouchableOpacity
              style={[styles.loginBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/auth/login" as any)}
              activeOpacity={0.8}
            >
              <IconSymbol name="lock.open.fill" size={18} color="#FFFFFF" />
              <Text style={styles.loginBtnText}>تسجيل الدخول</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text style={[styles.footer, { color: colors.muted }]}>
            © 2026 نظام إدارة بلدية كلجبرين. جميع الحقوق محفوظة.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerContent: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  logoContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  logo: {
    width: 56,
    height: 56,
  },
  headerText: {
    flex: 1,
    alignItems: "flex-end",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "right",
  },
  headerSubtitle: {
    fontSize: 13,
    textAlign: "right",
    marginTop: 2,
  },
  employeeBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-end",
  },
  employeeBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  mainContent: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -12,
    paddingTop: 24,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
    alignItems: "flex-end",
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: 8,
  },
  welcomeDesc: {
    fontSize: 14,
    textAlign: "right",
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: 14,
  },
  servicesGrid: {
    flexDirection: "row-reverse",
    gap: 12,
  },
  serviceCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    alignItems: "flex-end",
    gap: 8,
  },
  serviceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
  },
  serviceDesc: {
    fontSize: 12,
    textAlign: "right",
    lineHeight: 18,
  },
  serviceArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  featuresGrid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    gap: 12,
  },
  featureCard: {
    width: "47%",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    alignItems: "flex-end",
    gap: 8,
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
  },
  featureDesc: {
    fontSize: 11,
    textAlign: "right",
    lineHeight: 17,
  },
  employeeSection: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    alignItems: "flex-end",
    marginBottom: 24,
  },
  employeeSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: 8,
  },
  employeeSectionDesc: {
    fontSize: 13,
    textAlign: "right",
    lineHeight: 20,
    marginBottom: 16,
  },
  loginBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  loginBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
});
