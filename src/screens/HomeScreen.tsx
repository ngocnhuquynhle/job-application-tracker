import { useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import ApplicationCard from "../components/ApplicationCard";
import { COLORS, STATUS_COLORS } from "../constants/color";
import { useApplications } from "../context/ApplicationContext";
import { STATUSES } from "../schemas/applicationSchema";

type Filter = "All" | (typeof STATUSES)[number];

type Props = {
  onAdd: () => void;
  onEdit: (id: string) => void;
};

const FILTERS = ["All", ...STATUSES] as const;

export default function HomeScreen({ onAdd, onEdit }: Props) {
  const { applications, loading } = useApplications();

  const [filter, setFilter] = useState<Filter>("All");

  const filteredApplications = applications
    .filter((application) => filter === "All" || application.status === filter)
    .sort((a, b) => b.dateApplied.localeCompare(a.dateApplied));

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Job Tracker</Text>

      <Text style={styles.subtitle}>
        Every application is a step closer to your future.
      </Text>

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Total Applications</Text>

        <Text style={styles.total}>{applications.length}</Text>

        <View style={styles.summaryGrid}>
          {STATUSES.map((status) => (
            <View key={status} style={styles.summaryItem}>
              <Text
                style={[styles.summaryStatus, { color: STATUS_COLORS[status] }]}
              >
                {status}
              </Text>

              <Text style={styles.count}>
                {
                  applications.filter(
                    (application) => application.status === status,
                  ).length
                }
              </Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>My Applications</Text>

      <View style={styles.filterRow}>
        {FILTERS.map((item) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityState={{
              selected: filter === item,
            }}
            onPress={() => setFilter(item)}
            style={[
              styles.filterButton,
              filter === item && {
                backgroundColor:
                  item === "All" ? COLORS.primary : STATUS_COLORS[item],
              },
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === item && {
                  color: COLORS.white,
                },
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredApplications}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ApplicationCard application={item} onPress={() => onEdit(item.id)} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No applications yet</Text>

            <Text style={styles.emptyText}>
              {filter === "All"
                ? "Add your first job application to get started!"
                : `You have no applications with the ${filter} status.`}
            </Text>
          </View>
        }
      />

      <Pressable
        style={styles.addButton}
        accessibilityRole="button"
        onPress={onAdd}
      >
        <Text style={styles.addText}>+ Add Application</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 6,
    marginBottom: 20,
  },
  summary: {
    backgroundColor: COLORS.primaryLight,
    padding: 18,
    borderRadius: 20,
    marginBottom: 24,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.secondaryText,
  },
  total: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 12,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  summaryItem: {
    width: "47%",
    flexGrow: 1,
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
  },
  summaryStatus: {
    fontSize: 13,
    fontWeight: "600",
  },
  count: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 16,
  },
  filterButton: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text,
  },
  empty: {
    alignItems: "center",
    paddingVertical: 35,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    color: COLORS.secondaryText,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
  },
  addText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
