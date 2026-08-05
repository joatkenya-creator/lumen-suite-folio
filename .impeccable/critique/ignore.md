# Critique Ignore Rules
# Suppress these detector findings — they are intentional design choices, not defects.

## design-system-font-size — browser mockup chrome
# URL address bar text inside the decorative HeroBrowserMockup component.
# Browser chrome conventionally renders at 10–11px. This is ornamental UI, not readable content.
ignore-value: 11px
ignore-context: joatkenya.com/client-project

## design-system-font-size — floating metric badge sub-labels
# "After launch", "Lighthouse Score", "All devices" — secondary captions on small decorative
# stat chips that float beside the browser mockup. 10px is appropriate for the available space.
ignore-value: 10px
ignore-context: After launch
ignore-context: Lighthouse Score
ignore-context: All devices

## design-system-font-size — WhatsApp widget timestamp
# "Just now" hardcoded timestamp inside the WhatsApp chat bubble widget.
# Chat UI timestamps are conventionally 10px or smaller; this is expected widget behavior.
ignore-value: 10px
ignore-context: Just now
