import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { setLoggedIn } from "@/lib/storage";

// Demo credentials
const DEMO_USERS = [
  { username: "admin", password: "admin123", name: "محمد عبدالله الرشيد", role: "رئيس البلدية" },
  { username: "employee", password: "emp123", name: "سارة أحمد المطيري", role: "مدير قسم الشكاوى" },
];

export default function LoginScreen() {
  const colors = useColors();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("خطأ", "يرجى إدخال اسم المستخدم وكلمة المرور");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const user = DEMO_USERS.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        await setLoggedIn(true);
        router.replace("/dashboard" as any);
      } else {
        Alert.alert("خطأ في تسجيل الدخول", "اسم المستخدم أو كلمة المرور غير صحيحة");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <IconSymbol name="arrow.right" size={22} color={colors.primary} />
            <Text style={[styles.backText, { color: colors.primary }]}>الرئيسية</Text>
          </TouchableOpacity>

          {/* Logo */}
          <View style={styles.logoSection}>
            <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
              <Image
                source={{ uri: "https://d2xsxph8kpxj0f.cloudfront.net/310519663445650677/nZKrXrRVFgN88nraZNJrix/municipality-icon-C9VaiGKbyNKq8MmuPHD57D.webp" }}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.appName, { color: colors.foreground }]}>بلدية كلجبرين</Text>
            <Text style={[styles.loginTitle, { color: colors.primary }]}>دخول الموظفين</Text>
          </View>

          {/* Login Form */}
          <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>اسم المستخدم</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <IconSymbol name="person.fill" size={18} color={colors.muted} />
                <TextInput
                  style={[styles.input, { color: colors.foreground }]}
                  placeholder="أدخل اسم المستخدم"
                  placeholderTextColor={colors.muted}
                  value={username}
                  onChangeText={setUsername}
                  textAlign="right"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.foreground }]}>كلمة المرور</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <IconSymbol name={showPassword ? "eye.fill" : "lock.fill"} size={18} color={colors.muted} />
                </TouchableOpacity>
                <TextInput
                  style={[styles.input, { color: colors.foreground }]}
                  placeholder="أدخل كلمة المرور"
                  placeholderTextColor={colors.muted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  textAlign="right"
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
              </View>
            </View>

            <TouchableOpacity
              style={[styles.loginBtn, { backgroundColor: loading ? colors.muted : colors.primary }]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.8}
            >
              <IconSymbol name="lock.open.fill" size={18} color="#FFFFFF" />
              <Text style={styles.loginBtnText}>{loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}</Text>
            </TouchableOpacity>
          </View>

          {/* Demo Credentials */}
          <View style={[styles.demoCard, { backgroundColor: colors.warning + "10", borderColor: colors.warning + "40" }]}>
            <Text style={[styles.demoTitle, { color: colors.warning }]}>بيانات تجريبية</Text>
            <Text style={[styles.demoText, { color: colors.muted }]}>
              المدير: admin / admin123
            </Text>
            <Text style={[styles.demoText, { color: colors.muted }]}>
              الموظف: employee / emp123
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  backBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
    marginBottom: 32,
  },
  backText: {
    fontSize: 15,
    fontWeight: "600",
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 32,
    gap: 12,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 80,
    height: 80,
  },
  appName: {
    fontSize: 22,
    fontWeight: "700",
  },
  loginTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  formCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    gap: 16,
    marginBottom: 16,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  inputContainer: {
    flexDirection: "row-reverse",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  loginBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 4,
  },
  loginBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  demoCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    gap: 6,
    alignItems: "flex-end",
  },
  demoTitle: {
    fontSize: 13,
    fontWeight: "700",
  },
  demoText: {
    fontSize: 13,
  },
});
