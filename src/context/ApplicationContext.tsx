import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { Application, ApplicationFormData } from "../schemas/applicationSchema";

import {
    loadApplications,
    saveApplications,
} from "../storage/applicationStorage";

type ApplicationContextType = {
  applications: Application[];
  loading: boolean;
  addApplication: (data: ApplicationFormData) => Promise<void>;
  updateApplication: (id: string, data: ApplicationFormData) => Promise<void>;
  removeApplication: (id: string) => Promise<void>;
};

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined,
);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const savedApplications = await loadApplications();
        setApplications(savedApplications);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function addApplication(data: ApplicationFormData) {
    const newApplication: Application = {
      ...data,
      id: Date.now().toString(),
    };

    const updated = [...applications, newApplication];

    await saveApplications(updated);
    setApplications(updated);
  }

  async function updateApplication(id: string, data: ApplicationFormData) {
    const updated = applications.map((application) =>
      application.id === id ? { ...data, id } : application,
    );

    await saveApplications(updated);
    setApplications(updated);
  }

  async function removeApplication(id: string) {
    const updated = applications.filter((application) => application.id !== id);

    await saveApplications(updated);
    setApplications(updated);
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        addApplication,
        updateApplication,
        removeApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationContext);

  if (!context) {
    throw new Error("useApplications must be used inside ApplicationProvider");
  }

  return context;
}
