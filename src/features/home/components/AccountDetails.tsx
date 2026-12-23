import { APP_NAME } from "../../../shared/brand.ts";
import Eyebrow from "../../../shared/ui/Eyebrow.tsx";
import { GENDER_LABELS } from "../../users/genders.ts";
import { ROLE_LABELS } from "../../auth/permissions.ts";
import { getLabel } from "../../../shared/lib/labels.ts";
import { t } from "../../../shared/i18n/i18n.ts";
import type { ReactNode } from "react";
import type { User } from "../../users/api/userAdapter.ts";

interface FactProps {
  label: string;
  className?: string;
  children: ReactNode;
}

function Fact({ label, className = "", children }: FactProps) {
  return (
    <div className="rounded-2xl bg-slate-50 p-5">
      <dt className="text-sm font-medium text-slate-500">{label}</dt>
      <dd
        className={`wrap-anywhere mt-1 font-medium text-slate-900 ${className}`}
      >
        {children}
      </dd>
    </div>
  );
}

interface AccountDetailsProps {
  user: User;
  children?: ReactNode;
}

function AccountDetails({ user, children }: AccountDetailsProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
      <Eyebrow spacing="wide">{t("Your account")}</Eyebrow>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="wrap-anywhere text-3xl font-semibold text-slate-900">
            {t("Welcome, {name}", { name: user.name })}
          </h1>
          <p className="mt-2 text-slate-600">
            {t("Your {app} profile details.", { app: APP_NAME })}
          </p>
        </div>
        <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium capitalize text-blue-800">
          {getLabel(ROLE_LABELS, user.role)}
        </span>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <Fact label={t("Full name")}>{user.name}</Fact>
        <Fact label={t("Email")} className="break-all">
          {user.email}
        </Fact>
        {user.phone && <Fact label={t("Phone")}>{user.phone}</Fact>}
        {user.gender && (
          <Fact label={t("Gender")} className="capitalize">
            {getLabel(GENDER_LABELS, user.gender)}
          </Fact>
        )}
      </dl>
      {children}
    </section>
  );
}

export default AccountDetails;
