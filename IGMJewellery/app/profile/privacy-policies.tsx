import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CallUsComponent from "../../components/basic components/callUsComponent";
import { HapticButton } from "../../components/basic components/hapticButton";
import PrivacyPolicyContent, {
  PrivacyPolicyPalette,
} from "../../components/privacyPolicyContent";
import { COLORS } from "../../constants/theme";
import { useLuxury } from "../../context/luxuryContext";
import LuxuryPrivacyPoliciesScreen from "../luxury/profile/privacy-policies";

const PALETTE: PrivacyPolicyPalette = {
  heading: COLORS.text,
  body: COLORS.textSecondary,
  accent: COLORS.primary,
  border: COLORS.border,
};

/**
 * Both storefronts share this route, so every existing link to the policy
 * lands on the presentation the shopper is browsing in.
 */
export default function PrivacyPoliciesScreen() {
  const { isLuxury } = useLuxury();

  return isLuxury ? (
    <LuxuryPrivacyPoliciesScreen />
  ) : (
    <ClassicPrivacyPoliciesScreen />
  );
}

function ClassicPrivacyPoliciesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HapticButton onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#053844" />
        </HapticButton>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <HapticButton>
          <View style={styles.helpBadge}>
            <Text style={styles.helpText}>Help?</Text>
            <Ionicons name="call-outline" size={18} color="#053844" />
          </View>
        </HapticButton>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <PrivacyPolicyContent palette={PALETTE} />
        <View style={styles.callUs}>
          <CallUsComponent />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  helpBadge: { flexDirection: "row", alignItems: "center" },
  helpText: { fontSize: 13, marginRight: 8, color: COLORS.text },
  scroll: { padding: 16, paddingTop: 24, paddingBottom: 100 },
  callUs: { marginTop: 24 },
});
