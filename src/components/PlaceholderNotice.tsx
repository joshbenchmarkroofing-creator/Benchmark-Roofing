import { hasPlaceholders, site } from "@/config/site";

export const NOTICE_HEIGHT = 36;
export const showNotice = () => site.showPlaceholderNotice && !site.hidePlaceholders && hasPlaceholders();

/** Slim bar reminding the owner that some business details are placeholders. */
export function PlaceholderNotice() {
  if (!showNotice()) return null;
  return (
    <div
      role="note"
      className="relative z-[60] flex items-center justify-center bg-copper-soft px-4 text-center text-[0.75rem] font-medium text-copper-dark"
      style={{ height: NOTICE_HEIGHT }}
    >
      <span className="truncate">
        Demo build: reviews, project photos and some credentials are placeholders. Edit <code className="font-semibold">src/config</code> before launch.
      </span>
    </div>
  );
}
