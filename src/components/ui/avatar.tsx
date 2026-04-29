export function Avatar({
  name,
  src,
  size = 40,
}: {
  name: string;
  src?: string;
  size?: number;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return src ? (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className="rounded-full object-cover"
    />
  ) : (
    <div
      className="grid place-items-center rounded-full border border-[var(--line)] bg-[var(--primary-soft)] font-semibold text-[var(--primary)]"
      style={{ width: size, height: size }}
    >
      {initials}
    </div>
  );
}
