import { t } from "../../shared/i18n/i18n.ts";
import { PATHS } from "../../shared/paths.ts";
import LinkButton from "../../shared/ui/LinkButton.tsx";
import MessagePanel from "../../shared/ui/MessagePanel.tsx";
import Page from "../../shared/ui/Page.tsx";

const TITLE = t("Page not found");

function NotFoundPage() {
  return (
    <Page title={TITLE} width="narrow">
      <MessagePanel
        eyebrow="404"
        title={TITLE}
        message={t("The address may be wrong, or the page may have moved.")}
        action={<LinkButton to={PATHS.home}>{t("Go to home")}</LinkButton>}
      />
    </Page>
  );
}

export default NotFoundPage;
