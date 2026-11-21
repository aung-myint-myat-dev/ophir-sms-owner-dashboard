export default function Card({
  title,
  description,
  children,
  className,
}) {
  return (
    <div className={`p-4 border bg-card rounded-xl w-full ${className} shadow-sm`}>
      {title && description && (
        <div>
          <h3 className="text-xl font-semibold text-foreground">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {description}
          </p>
        </div>
      )}
      {children}
    </div>
  )
}