import { z } from "zod";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"] as const;

export const getToday = () => {
  const now = new Date();

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(now.getDate()).padStart(2, "0")}`;
};

export const applicationSchema = z
  .object({
    company: z.string().trim().min(1, "Enter the company name"),

    jobTitle: z.string().trim().min(1, "Enter the job title"),

    location: z.string().trim().min(1, "Enter a city or Remote"),

    dateApplied: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter the date in YYYY-MM-DD format"),

    status: z.enum(STATUSES, {
      error: "Select an application status",
    }),

    salaryMin: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),

    salaryMax: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),

    interviewDate: z
      .string()
      .regex(
        /^\d{4}-\d{2}-\d{2}$/,
        "Enter the interview date in YYYY-MM-DD format",
      )
      .or(z.literal("")),

    offerAmount: z
      .string()
      .regex(/^\d*$/, "Enter a whole number without $ or commas"),

    contactEmail: z
      .email("Enter a valid email address or leave it empty")
      .or(z.literal("")),

    notes: z.string().max(500, "Notes cannot exceed 500 characters"),
  })

  .refine((data) => data.dateApplied <= getToday(), {
    message: "Date applied cannot be in the future",
    path: ["dateApplied"],
  })

  .refine(
    (data) => {
      if (data.salaryMin === "" || data.salaryMax === "") {
        return true;
      }

      return Number(data.salaryMax) >= Number(data.salaryMin);
    },
    {
      message: "Maximum salary must be at least the minimum salary",
      path: ["salaryMax"],
    },
  )

  .refine(
    (data) => {
      return data.status !== "Interview" || data.interviewDate !== "";
    },
    {
      message: "Enter the interview date",
      path: ["interviewDate"],
    },
  )

  .refine(
    (data) => {
      return (
        data.interviewDate === "" || data.interviewDate >= data.dateApplied
      );
    },
    {
      message: "Interview date cannot be before the date applied",
      path: ["interviewDate"],
    },
  )

  .refine(
    (data) => {
      return data.status !== "Offer" || /^\d+$/.test(data.offerAmount);
    },
    {
      message: "Enter a valid whole-number offer amount",
      path: ["offerAmount"],
    },
  )

  .refine(
    (data) => {
      return data.status === "Offer" || data.offerAmount === "";
    },
    {
      message: "Offer amount must be empty unless the status is Offer",
      path: ["offerAmount"],
    },
  );

export type ApplicationFormData = z.infer<typeof applicationSchema>;

export type Application = ApplicationFormData & {
  id: string;
};

export const defaultValues: ApplicationFormData = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: "",
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
};
