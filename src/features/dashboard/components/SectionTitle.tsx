interface SectionTitleProps {
  title: string;
  description?: string;
}

function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <div>
      <h2 className="text-base font-bold text-slate-900">{title}</h2>
      {description && <p className="text-xs text-slate-500">{description}</p>}
    </div>
  );
}

export default SectionTitle;
