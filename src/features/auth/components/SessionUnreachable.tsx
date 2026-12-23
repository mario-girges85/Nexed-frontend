import { t } from "../../../shared/i18n/i18n.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import { useAuth } from "../hooks/useAuth.ts";

function SessionUnreachable() {
  const { retry } = useAuth();
  return (
    <Alert tone="error" onRetry={retry}>
      {t("Could not reach the server to check your session.")}
    </Alert>
  );
}

export default SessionUnreachable;
