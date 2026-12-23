import { useState } from "react";
import BackLink from "../../../shared/ui/BackLink.tsx";
import Button from "../../../shared/ui/Button.tsx";
import Page from "../../../shared/ui/Page.tsx";
import BulkUploadForm from "../components/BulkUploadForm.tsx";
import BulkUploadReport from "../components/BulkUploadReport.tsx";
import { useUploadBulkUsers } from "../hooks/useUsers.ts";

function BulkUsersPage() {
  const upload = useUploadBulkUsers();
  const [uploadNumber, setUploadNumber] = useState(1);

  const startOver = () => {
    upload.reset();
    setUploadNumber((current) => current + 1);
  };

  return (
    <Page title="Bulk upload" width="medium">
      <BackLink to="/users">Back to users</BackLink>
      <Page.Header
        eyebrow="User management"
        title="Bulk upload"
        description="Import multiple users from the Excel template. The report will show which rows were accepted and which need attention."
      />
      <BulkUploadForm
        key={uploadNumber}
        isUploading={upload.isPending}
        uploadError={upload.error}
        onUpload={upload.mutate}
        onFileChange={upload.reset}
      />
      {upload.isSuccess && (
        <>
          <BulkUploadReport report={upload.data} />
          <div className="mt-5 flex justify-end">
            <Button variant="outlined" onClick={startOver}>
              Start another upload
            </Button>
          </div>
        </>
      )}
    </Page>
  );
}

export default BulkUsersPage;
