import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CallUsComponent from "../../components/basic components/callUsComponent";
import { HapticButton } from "../../components/basic components/hapticButton";
import LegalDocumentContent, {
  LEGAL_DOCUMENTS,
  LegalDocumentPalette,
  legalDocumentFor,
} from "../../components/legalDocumentContent";
import { COLORS } from "../../constants/theme";
import { useLuxury } from "../../context/luxuryContext";
import LuxuryPrivacyPoliciesScreen from "../luxury/profile/privacy-policies";

const PALETTE: LegalDocumentPalette = {
  heading: COLORS.text,
  body: COLORS.textSecondary,
  accent: COLORS.primary,
  border: COLORS.border,
};

/**
 * Privacy Policy and Terms of Use, as tabs. Open with `?tab=terms` to land on
 * the Terms of Use.
 *
 * Both storefronts share this route, so every existing link to the policies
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
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const [activeDoc, setActiveDoc] = useState(() => legalDocumentFor(tab));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HapticButton onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#053844" />
        </HapticButton>
        <Text style={styles.headerTitle}>{activeDoc.title}</Text>
        {/* Balances the back button so the title stays centred. */}
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.tabBar}>
        {LEGAL_DOCUMENTS.map((doc) => {
          const isActive = doc.id === activeDoc.id;
          return (
            <HapticButton
              key={doc.id}
              onPress={() => setActiveDoc(doc)}
              style={[styles.tab, isActive && styles.activeTab]}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {doc.title}
              </Text>
            </HapticButton>
          );
        })}
      </View>

      {/* Keyed by document so switching tabs starts the new one at the top. */}
      <ScrollView key={activeDoc.id} contentContainerStyle={styles.scroll}>
        <LegalDocumentContent documentId={activeDoc.id} palette={PALETTE} />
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
  headerSpacer: { width: 40 },
  tabBar: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: { borderBottomColor: COLORS.primary },
  tabText: { color: "#888", fontWeight: "600" },
  activeTabText: { color: COLORS.primary },
  scroll: { padding: 16, paddingTop: 24, paddingBottom: 100 },
  callUs: { marginTop: 24 },
});
