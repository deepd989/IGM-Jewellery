import { HapticButton } from "@/components/basic components/hapticButton";
import PrivacyPolicyContent, {
  PrivacyPolicyPalette,
} from "@/components/privacyPolicyContent";
import { LUXURY_COLORS, LUXURY_SPACING } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import LuxuryScreenHeader from "../components/luxuryScreenHeader";
import LuxuryContactSupport from "./components/luxuryContactSupport";
import LuxuryProfileCard from "./components/luxuryProfileCard";

const PALETTE: PrivacyPolicyPalette = {
  heading: LUXURY_COLORS.text,
  body: LUXURY_COLORS.textMuted,
  accent: LUXURY_COLORS.accent,
  border: LUXURY_COLORS.border,
};

/**
 * The luxury storefront's policy screen. Same copy as
 * app/profile/privacy-policies.tsx, set on the dark ground.
 */
export default function LuxuryPrivacyPoliciesScreen() {
  return (
    <View style={styles.screen}>
      <LuxuryScreenHeader
        title="Privacy Policy"
        showBack
        variant="glass"
        right={
          <HapticButton style={styles.help} activeOpacity={0.8}>
            <Text style={styles.helpText}>Help?</Text>
            <Ionicons
              name="call-outline"
              size={18}
              color={LUXURY_COLORS.accent}
            />
          </HapticButton>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <LuxuryProfileCard style={styles.body}>
          <PrivacyPolicyContent palette={PALETTE} />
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
  help: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  helpText: {
    fontSize: 13,
    color: LUXURY_COLORS.text,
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
