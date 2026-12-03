import { useLocalSearchParams, useRouter } from "expo-router";

import ApplicationScreen from "../screens/ApplicationScreen";

export default function ApplicationPage() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{
    id?: string;
  }>();

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return <ApplicationScreen id={id} onBack={goBack} />;
}
