import { AcademicCapIcon } from "@heroicons/react/24/outline";

const SIZES = {
  sm: { box: "h-10 w-10 rounded-xl", icon: "h-5 w-5" },
  md: { box: "h-12 w-12 rounded-2xl", icon: "h-6 w-6" },
  lg: { box: "h-14 w-14 rounded-2xl", icon: "h-7 w-7" },
};

interface SubjectIconProps {
  size: keyof typeof SIZES;
}

/** Marks a course or a major. */
function SubjectIcon({ size }: SubjectIconProps) {
  return (
    <span
      className={`grid shrink-0 place-items-center bg-blue-50 text-blue-800 ${SIZES[size].box}`}
    >
      <AcademicCapIcon className={SIZES[size].icon} />
    </span>
  );
}

export default SubjectIcon;
