import iconUrl from "/pavillion-icon.png";

interface PavillionMarkProps {
  size?: number;
  className?: string;
  rounded?: boolean;
}

/**
 * Official Pavillion Hub brand mark.
 *
 * Renders the stylized "P" logo: a navy circuit-board left side blending
 * into a teal/turquoise right side with a chat-bubble tail. Sourced from
 * the official brand asset (dark navy backdrop is part of the icon).
 *
 * - `size` controls the rendered px dimensions (square).
 * - `rounded` adds rounded corners (default: true) for an app-icon feel.
 */
export function PavillionMark({
  size = 40,
  className = "",
  rounded = true,
}: PavillionMarkProps) {
  return (
    <img
      src={iconUrl}
      alt="Pavillion Hub"
      width={size}
      height={size}
      className={[
        "object-contain flex-shrink-0 select-none",
        rounded ? "rounded-[22%]" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      draggable={false}
    />
  );
}
