import LegalDocumentContent, {
  LEGAL_DOCUMENTS,
  LegalDocumentPalette,
  legalDocumentFor,
} from "@/components/legalDocumentContent";
import { LUXURY_COLORS, LUXURY_SPACING } from "@/constants/theme";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import LuxuryScreenHeader from "../components/luxuryScreenHeader";
import LuxuryCategoryTabs from "./components/luxuryCategoryTabs";
import LuxuryContactSupport from "./components/luxuryContactSupport";
import LuxuryProfileCard from "./components/luxuryProfileCard";

const PALETTE: LegalDocumentPalette = {
  heading: LUXURY_COLORS.text,
  body: LUXURY_COLORS.textMuted,
  accent: LUXURY_COLORS.accent,
  border: LUXURY_COLORS.border,
};

const TAB_TITLES = LEGAL_DOCUMENTS.map((doc) => doc.title);

/**
 * The luxury storefront's policies screen: Privacy Policy and Terms of Use as
 * tabs, same copy as app/profile/privacy-policies.tsx, set on the dark ground.
 */
export default function LuxuryPrivacyPoliciesScreen() {
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const [activeDoc, setActiveDoc] = useState(() => legalDocumentFor(tab));

  return (
    <View style={styles.screen}>
      <LuxuryScreenHeader
        title={activeDoc.title}
        showBack
        variant="glass"
      />

      <LuxuryCategoryTabs
        categories={TAB_TITLES}
        activeCategory={activeDoc.title}
        onSelect={(title) =>
          setActiveDoc(
            LEGAL_DOCUMENTS.find((doc) => doc.title === title) ?? activeDoc,
          )
        }
        style={styles.tabs}
      />

      {/* Keyed by document so switching tabs starts the new one at the top. */}
      <ScrollView
        key={activeDoc.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <LuxuryProfileCard style={styles.body}>
          <LegalDocumentContent documentId={activeDoc.id} palette={PALETTE} />
        </LuxuryProfileCard>

        <LuxuryContactSupport />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: LUXURY_COLORS.primary,
  },
  tabs: {
    marginTop: 8,
    flexGrow: 0,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: LUXURY_SPACING / 3,
    paddingBottom: 60,
  },
  body: {
    padding: 16,
    marginBottom: 16,
  },
});
