import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, STATUS_COLORS } from "../constants/color";
import { Application } from "../schemas/applicationSchema";

type Props = {
  application: Application;
  onPress: () => void;
};

export default function ApplicationCard({ application, onPress }: Props) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Edit ${application.company} application`}
    >
      <View style={styles.row}>
        <Text style={styles.company}>{application.company}</Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: STATUS_COLORS[application.status],
            },
          ]}
        >
          <Text style={styles.badgeText}>{application.status}</Text>
        </View>
      </View>

      <Text style={styles.jobTitle}>{application.jobTitle}</Text>

      <Text style={styles.details}>{application.location}</Text>

      <Text style={styles.details}>Applied: {application.dateApplied}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  company: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  badge: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "600",
  },
  jobTitle: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 6,
  },
  details: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 4,
  },
});
