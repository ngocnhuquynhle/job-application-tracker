import AsyncStorage from "@react-native-async-storage/async-storage";
import { Application } from "../schemas/applicationSchema";

const STORAGE_KEY = "job_applications";

export async function loadApplications(): Promise<Application[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load applications:", error);
    return [];
  }
}

export async function saveApplications(
  applications: Application[],
): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (error) {
    console.error("Failed to save applications:", error);
    throw error;
  }
}
