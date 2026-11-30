import {
  PRIVACY_POLICY_BLOCKS,
  PRIVACY_POLICY_HEADER,
  PolicyBlock,
} from "@/constants/privacyPolicy";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export type PrivacyPolicyPalette = {
  /** Titles, section headings and bold spans. */
  heading: string;
  /** Body copy. */
  body: string;
  /** Sub-clause headings, list markers and the brand line. */
  accent: string;
  /** Rules between sections and table-card borders. */
  border: string;
};

/**
 * Renders the Elanzia privacy policy (constants/privacyPolicy.ts) in the
 * colours of whichever storefront hosts it.
 */
export default function PrivacyPolicyContent({
  palette,
}: {
  palette: PrivacyPolicyPalette;
}) {
  const { title, brand, tagline, details } = PRIVACY_POLICY_HEADER;

  return (
    <View>
      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: palette.heading }]}>{title}</Text>
        <Text style={[styles.brand, { color: palette.accent }]}>{brand}</Text>
        <Text style={[styles.tagline, { color: palette.body }]}>{tagline}</Text>
        <View style={styles.details}>
          {details.map(({ label, value }) => (
            <Text key={label} style={[styles.detail, { color: palette.body }]}>
              <Text style={[styles.bold, { color: palette.heading }]}>
                {label}:
              </Text>{" "}
              {value}
            </Text>
          ))}
        </View>
      </View>

      {PRIVACY_POLICY_BLOCKS.map((block, index) => (
        <PolicyBlockView key={index} block={block} palette={palette} />
      ))}
    </View>
  );
}

function PolicyBlockView({
  block,
  palette,
}: {
  block: PolicyBlock;
  palette: PrivacyPolicyPalette;
}) {
  switch (block.type) {
    case "heading":
      return (
        <Text
          style={[
            styles.heading,
            { color: palette.heading, borderTopColor: palette.border },
          ]}
        >
          {block.text}
        </Text>
      );

    case "subheading":
      return (
        <Text style={[styles.subheading, { color: palette.accent }]}>
          {block.text}
        </Text>
      );

    case "paragraph":
      return (
        <Text style={[styles.paragraph, { color: palette.body }]}>
          {"runs" in block
            ? block.runs.map((run, i) =>
                run.bold ? (
                  <Text
                    key={i}
                    style={[styles.bold, { color: palette.heading }]}
                  >
                    {run.text}
                  </Text>
                ) : (
                  run.text
                ),
              )
            : block.text}
        </Text>
      );

    case "item":
    case "bullet":
      return (
        <View style={styles.listRow}>
          <Text
            style={[
              styles.marker,
              block.type === "item" && styles.itemMarker,
              { color: palette.accent },
            ]}
          >
            {block.type === "item" ? block.marker : "•"}
          </Text>
          <Text style={[styles.listText, { color: palette.body }]}>
            {block.text}
          </Text>
        </View>
      );

    case "table": {
      const [primaryHeader, ...otherHeaders] = block.headers;
      // Several columns don't fit a phone width, so each row becomes a card:
      // the first column is its title, the rest are labelled fields.
      return (
        <View style={styles.table}>
          {block.rows.map(([primary, ...others], rowIndex) => (
            <View
              key={rowIndex}
              style={[styles.tableCard, { borderColor: palette.border }]}
            >
              <Text style={[styles.tableLabel, { color: palette.accent }]}>
                {primaryHeader}
              </Text>
              <Text style={[styles.tableTitle, { color: palette.heading }]}>
                {primary}
              </Text>
              {others.map((value, i) => (
                <View key={i} style={styles.tableField}>
                  <Text style={[styles.tableLabel, { color: palette.accent }]}>
                    {otherHeaders[i]}
                  </Text>
                  <Text style={[styles.tableValue, { color: palette.body }]}>
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      );
    }
  }
}

const styles = StyleSheet.create({
  titleBlock: {
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 1.5,
    textAlign: "center",
  },
  brand: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 3,
    marginTop: 6,
  },
  tagline: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 8,
  },
  details: {
    marginTop: 12,
    alignItems: "center",
    gap: 2,
  },
  detail: {
    fontSize: 12,
    lineHeight: 18,
  },
  heading: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
    marginTop: 20,
    marginBottom: 10,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  subheading: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 10,
  },
  bold: {
    fontWeight: "700",
  },
  listRow: {
    flexDirection: "row",
    paddingLeft: 4,
    marginBottom: 6,
  },
  marker: {
    width: 16,
    fontSize: 13,
    lineHeight: 21,
  },
  itemMarker: {
    width: 28,
  },
  listText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 21,
  },
  table: {
    gap: 10,
    marginTop: 4,
    marginBottom: 10,
  },
  tableCard: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  tableTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },
  tableField: {
    marginTop: 10,
  },
  tableLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  tableValue: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 2,
  },
});
