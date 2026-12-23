import Alert from "./Alert.tsx";

interface SuccessNoticeProps {
  message: string;
  className?: string;
}

/** Shows nothing while `message` is empty. */
function SuccessNotice({ message, className = "mb-4" }: SuccessNoticeProps) {
  if (!message) return null;
  return (
    <Alert tone="success" className={className}>
      {message}
    </Alert>
  );
}

export default SuccessNotice;
