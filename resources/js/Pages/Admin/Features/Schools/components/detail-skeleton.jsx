import Card from "../../../Components/Ui/Card";

export default function DetailSkeleton({ fields }) {
  return (
    <Card title="School Information" description="Your school basic information." aria-label="Loading school details" aria-busy="true">
      <div className="mb-5 h-5 w-40 animate-pulse rounded bg-muted mt-6" />
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className="space-y-2">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </Card>
  );
}