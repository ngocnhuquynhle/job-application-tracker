import { useRouter } from "expo-router";
import HomeScreen from "../screens/HomeScreen";

export default function Index() {
  const router = useRouter();

  return (
    <HomeScreen
      onAdd={() => router.push("/application")}
      onEdit={(id) =>
        router.push({
          pathname: "/application",
          params: { id },
        })
      }
    />
  );
}
