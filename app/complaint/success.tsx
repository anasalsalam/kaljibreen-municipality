import { View, Text, TouchableOpacity, StyleSheet, Share, Platform } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function ComplaintSuccessScreen() {
  const colors = useColors();
  const { trackingNumber } = useLocalSearchParams<{ trackingNumber: string }>();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `رقم تتبع شكواي في بلدية كلجبرين: ${trackingNumber}`,
        title: "رقم تتبع الشكوى",
      });
    } catch {
      // ignore
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        {/* Success Icon */}
        <View style={[styles.iconContainer, { backgroundColor: colors.success + "15" }]}>
          <IconSymbol name="checkmark.circle.fill" size={72} color={colors.success} />
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>تم تقديم شكواك بنجاح!</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          شكراً لك. سيتم معالجة شكواك من قبل الجهات المختصة في أقرب وقت ممكن
        </Text>

        {/* Tracking Number Card */}
        <View style={[styles.trackingCard, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "30" }]}>
          <Text style={[styles.trackingLabel, { color: colors.muted }]}>رقم التتبع الخاص بك</Text>
          <Text style={[styles.trackingNumber, { color: colors.primary }]}>{trackingNumber}</Text>
          <Text style={[styles.trackingNote, { color: colors.muted }]}>
            احتفظ بهذا الرقم لمتابعة حالة شكواك
          </Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={[styles.shareBtn, { backgroundColor: colors.primary }]}
          onPress={handleShare}
          activeOpacity={0.8}
        >
          <IconSymbol name="square.and.arrow.up" size={18} color="#FFFFFF" />
          <Text style={styles.shareBtnText}>مشاركة رقم التتبع</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.trackBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
          onPress={() => router.push({ pathname: "/complaint/track" as any, params: { prefill: trackingNumber } })}
          activeOpacity={0.7}
        >
          <IconSymbol name="magnifyingglass" size={18} color={colors.primary} />
          <Text style={[styles.trackBtnText, { color: colors.primary }]}>تتبع الشكوى</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => router.replace("/")}
          activeOpacity={0.7}
        >
          <Text style={[styles.homeBtnText, { color: colors.muted }]}>العودة للرئيسية</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  trackingCard: {
    width: "100%",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  trackingLabel: {
    fontSize: 13,
    fontWeight: "500",
  },
  trackingNumber: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 1,
  },
  trackingNote: {
    fontSize: 12,
    textAlign: "center",
  },
  shareBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: "center",
  },
  shareBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  trackBtn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
    width: "100%",
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: "center",
    borderWidth: 1,
  },
  trackBtnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  homeBtn: {
    paddingVertical: 12,
  },
  homeBtnText: {
    fontSize: 14,
  },
});
