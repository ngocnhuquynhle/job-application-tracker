import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import FormInput from "./FormInput";

import {
  ApplicationFormData,
  applicationSchema,
  defaultValues,
  STATUSES,
} from "../schemas/applicationSchema";

import { COLORS, STATUS_COLORS } from "../constants/color";

type Props = {
  initialValues?: ApplicationFormData;
  onSave: (data: ApplicationFormData) => void | Promise<void>;
};

export default function ApplicationForm({ initialValues, onSave }: Props) {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: initialValues ?? defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldUnregister: false,
  });

  const status = watch("status");
  console.log("Status:", status);
  console.log("Offer Amount:", watch("offerAmount"));
  const notes = watch("notes");

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          {initialValues ? "Edit Application" : "New Application"}
        </Text>

        <Text style={styles.subtitle}>
          {initialValues
            ? "Update your job application details."
            : "Keep track of your next career opportunity."}
        </Text>

        <Text style={styles.sectionTitle}>Basic Information</Text>

        <Controller
          control={control}
          name="company"
          render={({ field }) => (
            <FormInput
              label="Company *"
              placeholder="e.g. Shopify"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errors.company?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="jobTitle"
          render={({ field }) => (
            <FormInput
              label="Job Title *"
              placeholder="e.g. Frontend Developer"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errors.jobTitle?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="location"
          render={({ field }) => (
            <FormInput
              label="Location *"
              placeholder="e.g. Calgary or Remote"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={errors.location?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="dateApplied"
          render={({ field }) => (
            <FormInput
              label="Date Applied *"
              placeholder="YYYY-MM-DD"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              autoCapitalize="none"
              error={errors.dateApplied?.message}
            />
          )}
        />

        <Text style={styles.sectionTitle}>Application Status</Text>

        <Text style={styles.label}>Status *</Text>

        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <View style={styles.statusContainer}>
              {STATUSES.map((item) => {
                const selected = field.value === item;

                return (
                  <Pressable
                    key={item}
                    accessibilityRole="button"
                    accessibilityLabel={`${item} status`}
                    accessibilityState={{ selected }}
                    onPress={() => {
                      field.onChange(item);

                      if (item !== "Interview") {
                        setValue("interviewDate", "", {
                          shouldValidate: true,
                        });
                      }
                    }}
                    style={[
                      styles.statusButton,
                      selected && {
                        backgroundColor: STATUS_COLORS[item],
                        borderColor: STATUS_COLORS[item],
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        selected && styles.selectedStatusText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        />

        {errors.status && (
          <Text style={styles.errorText}>{errors.status.message}</Text>
        )}

        {status === "Interview" && (
          <Controller
            control={control}
            name="interviewDate"
            render={({ field }) => (
              <FormInput
                label="Interview Date *"
                placeholder="YYYY-MM-DD"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                autoCapitalize="none"
                error={errors.interviewDate?.message}
              />
            )}
          />
        )}

        {status === "Offer" && (
          <Controller
            control={control}
            name="offerAmount"
            render={({ field }) => (
              <FormInput
                label="Offer Amount *"
                placeholder="e.g. 75000"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                keyboardType="number-pad"
                error={errors.offerAmount?.message}
              />
            )}
          />
        )}

        {status !== "Offer" && errors.offerAmount && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{errors.offerAmount.message}</Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear previous offer amount"
              onPress={() =>
                setValue("offerAmount", "", {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>
                Clear previous offer amount
              </Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.sectionTitle}>Salary Information</Text>

        <Text style={styles.helperText}>
          Optional — enter whole numbers without $ or commas.
        </Text>

        <Controller
          control={control}
          name="salaryMin"
          render={({ field }) => (
            <FormInput
              label="Minimum Salary"
              placeholder="e.g. 50000"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              keyboardType="number-pad"
              error={errors.salaryMin?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="salaryMax"
          render={({ field }) => (
            <FormInput
              label="Maximum Salary"
              placeholder="e.g. 70000"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              keyboardType="number-pad"
              error={errors.salaryMax?.message}
            />
          )}
        />

        <Text style={styles.sectionTitle}>Additional Information</Text>

        <Controller
          control={control}
          name="contactEmail"
          render={({ field }) => (
            <FormInput
              label="Contact Email"
              placeholder="e.g. recruiter@company.com"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.contactEmail?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="notes"
          render={({ field }) => (
            <FormInput
              label="Notes"
              placeholder="Add any important details..."
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              error={errors.notes?.message}
            />
          )}
        />

        <Text
          style={[
            styles.characterCount,
            notes.length > 500 && {
              color: COLORS.error,
            },
          ]}
        >
          {notes.length}/500 characters
        </Text>

        <Text style={styles.requiredText}>* Required fields</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Save application"
          disabled={isSubmitting}
          onPress={() => handleSubmit(onSave)()}
          style={[styles.saveButton, isSubmitting && styles.disabledButton]}
        >
          <Text style={styles.saveText}>
            {isSubmitting
              ? "Saving..."
              : initialValues
                ? "Save Changes"
                : "Save Application"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    lineHeight: 20,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
    marginTop: 20,
    marginBottom: 14,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 8,
  },

  statusContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },

  statusButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 44,
    flexBasis: "45%",
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  statusText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
  },

  selectedStatusText: {
    color: COLORS.white,
  },

  helperText: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginBottom: 14,
    lineHeight: 19,
  },

  errorContainer: {
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 16,
  },

  errorText: {
    color: COLORS.error,
    fontSize: 13,
    marginBottom: 8,
    lineHeight: 19,
  },

  clearButton: {
    minHeight: 44,
    justifyContent: "center",
  },

  clearButtonText: {
    color: COLORS.primary,
    fontWeight: "600",
    textDecorationLine: "underline",
  },

  characterCount: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: "right",
    marginBottom: 12,
  },

  requiredText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    marginTop: 10,
    marginBottom: 12,
  },

  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    minHeight: 50,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
