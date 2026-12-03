import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import ApplicationForm from "../components/ApplicationForm";
import { COLORS } from "../constants/color";
import { useApplications } from "../context/ApplicationContext";
import { ApplicationFormData } from "../schemas/applicationSchema";

type Props = {
  id?: string;
  onBack: () => void;
};

export default function ApplicationScreen({ id, onBack }: Props) {
  const {
    applications,
    loading,
    addApplication,
    updateApplication,
    removeApplication,
  } = useApplications();

  const [saving, setSaving] = useState(false);

  const existingApplication = applications.find(
    (application) => application.id === id,
  );

  async function handleSave(data: ApplicationFormData) {
    if (saving) return;

    setSaving(true);

    try {
      if (id) {
        await updateApplication(id, data);
      } else {
        await addApplication(data);
      }

      onBack();
    } catch {
      Alert.alert(
        "Unable to save",
        "Please try saving your application again.",
      );
    } finally {
      setSaving(false);
    }
  }

  function handleDelete() {
    if (!id || saving) return;

    Alert.alert("Delete application?", "This cannot be undone.", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await removeApplication(id);
            onBack();
          } catch {
            Alert.alert("Unable to delete", "Please try again.");
          }
        },
      },
    ]);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  if (id && !existingApplication) {
    return (
      <View style={styles.center}>
        <Text>Application not found.</Text>

        <Pressable onPress={onBack}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ApplicationForm
        key={id ?? "new"}
        initialValues={existingApplication}
        onSave={handleSave}
      />

      {id && (
        <Pressable
          style={styles.deleteButton}
          accessibilityRole="button"
          disabled={saving}
          onPress={handleDelete}
        >
          <Text style={styles.deleteText}>Delete Application</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  backText: {
    color: COLORS.primary,
    marginTop: 15,
    fontWeight: "600",
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: 14,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  deleteText: {
    color: COLORS.error,
    fontSize: 16,
    fontWeight: "600",
  },
});
