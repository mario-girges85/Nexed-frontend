import { t } from "../../../shared/i18n/i18n.ts";
import { type ChangeEvent, type SubmitEvent, useState } from "react";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
} from "@heroicons/react/24/outline";
import { useMutation } from "@tanstack/react-query";
import { downloadBlob } from "../../../shared/lib/downloadBlob.ts";
import Alert from "../../../shared/ui/Alert.tsx";
import Button from "../../../shared/ui/Button.tsx";
import Card from "../../../shared/ui/Card.tsx";
import Heading from "../../../shared/ui/Heading.tsx";
import { downloadBulkUsersTemplate } from "../api/usersApi.ts";
import { getWorkbookProblem } from "./workbookFile.ts";

interface BulkUploadFormProps {
  isUploading: boolean;
  uploadError: Error | null;
  onUpload: (file: File) => void;
  onFileChange: () => void;
}

function BulkUploadForm({
  isUploading,
  uploadError,
  onUpload,
  onFileChange,
}: BulkUploadFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [fileProblem, setFileProblem] = useState("");
  const downloadTemplate = useMutation({
    mutationFn: downloadBulkUsersTemplate,
    onSuccess: (blob) => downloadBlob(blob, "users_template.xlsx"),
  });
  const error =
    fileProblem || uploadError?.message || downloadTemplate.error?.message;

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    downloadTemplate.reset();
    if (file) onUpload(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const chosenFile = event.target.files?.[0] ?? null;
    const problem = chosenFile ? getWorkbookProblem(chosenFile) : "";
    setFile(problem ? null : chosenFile);
    setFileProblem(problem);
    // Clearing the input lets the same file be picked again after it is fixed.
    event.target.value = "";
    downloadTemplate.reset();
    onFileChange();
  };

  return (
    <Card className="overflow-hidden p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-800">
              <ArrowUpTrayIcon className="h-6 w-6" />
            </div>
            <div>
              <Heading as="h2" size="md">
                {t("Upload an Excel workbook")}
              </Heading>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {t(
                  "Start with the official template so column names and required fields match the import format.",
                )}
              </p>
            </div>
          </div>
          <Button
            variant="outlined"
            size="sm"
            onClick={() => downloadTemplate.mutate()}
            disabled={downloadTemplate.isPending}
            className="mt-5 inline-flex items-center gap-2"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            {downloadTemplate.isPending
              ? t("Preparing template…")
              : t("Download Excel template")}
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="w-full lg:min-w-[360px]">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {t("Excel file (.xlsx)")}
          </span>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 bg-white p-2 text-sm text-slate-600 focus-within:ring-2 focus-within:ring-blue-500">
            <span className="shrink-0 rounded-lg bg-blue-50 px-3 py-2 font-medium text-blue-800">
              {t("Choose file")}
            </span>
            <span className="truncate">
              {file?.name ?? t("No file chosen")}
            </span>
            <input
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              disabled={isUploading}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
          <Button
            type="submit"
            disabled={isUploading || !file}
            className="mt-4 inline-flex items-center gap-2"
          >
            <ArrowUpTrayIcon className="h-4 w-4" />
            {isUploading ? t("Uploading and processing…") : t("Upload users")}
          </Button>
        </form>
      </div>
      {error && (
        <Alert tone="error" className="mt-6">
          {error}
        </Alert>
      )}
    </Card>
  );
}

export default BulkUploadForm;
