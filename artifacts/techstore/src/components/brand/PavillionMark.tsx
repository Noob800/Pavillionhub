import iconUrl from "/pavillion-icon-clean.png";

interface PavillionMarkProps {
  size?: number;
  className?: string;
  rounded?: boolean;
}

/**
 * Official Pavillion Hub brand mark — clean (background removed).
 *
 * Renders the stylized "P" logo: a navy circuit-board left side blending
 * into a teal/turquoise right side with a chat-bubble tail. Background
 * has been transparency-stripped so the mark sits cleanly on any surface.
 */
export function PavillionMark({
  size = 40,
  className = "",
  rounded = false,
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
