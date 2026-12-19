# Information displayed on an event page

These are display fields, not database columns or a production submission contract. Use `null` for unknown optional values. A reviewer must be able to distinguish unknown, extracted and corrected information; the draft/evidence model is up to the contributor.

| Field | Meaning |
|---|---|
| `event_title` | Event name; needed for a meaningful preview. |
| `event_subtitle` | Optional short summary. |
| `event_description` | Plain-text description; preserve line breaks, never treat extraction as executable HTML. |
| `event_image_url` | Optional display image. The reference accepts local relative assets only. A brochure supplied for extraction is not automatically authorized as a public promotional image. |
| `tags` | Optional short labels for type, theme or audience. No required classification system is imposed. |
| `occ_first_date` | First explicitly identified date, `YYYY-MM-DD`. |
| `occ_last_date` | Optional explicitly identified final date, `YYYY-MM-DD`. |
| `occ_start_time` | Optional local start time, `HH:MM`. |
| `occ_end_time` | Optional local end time, `HH:MM`. |
| `timezone` | Timezone if established, preferably an IANA identifier such as `Europe/Rome`. |
| `all_day` | `true` only when all-day is explicit; `null` means unknown. Missing time does not mean all-day. |
| `occ_ticket` | Optional admission/price text, including conditions. Unknown is not free; a deposit is not the total price. |
| `venue_name` | Actual venue name. |
| `venue_address` | Street and number if known. |
| `venue_city` | Municipality if known. |
| `venue_province` | Province abbreviation if known. |
| `organizer_name` | Organizer name if known. |
| `organizer_email` | Public contact, if appropriate to display. |
| `organizer_phone` | Public contact, if appropriate to display. |
| `organizer_website` | Organizer website if verified. This reference displays text rather than creating outbound requests. |

## Layout

1. Optional image.
2. Title, optional subtitle and tags.
3. Description.
4. Date/time, location and admission information cards.
5. Optional organizer/contact block.

The reference omits navigation to other products, accounts, favorites, maps and publication controls. None is needed to demonstrate extraction into an event page.

## Review expectations

- Leave missing dates, years, times, prices and locations unresolved; do not invent them to complete the layout.
- Show conflicting readings to the reviewer. Confidence scores, if used, are not verification.
- Do not infer a midnight start or an overnight end date from an absent value.
- An overall date range does not imply that the event runs continuously or every day. Multiple sessions, cancellations and recurring programmes need an explicit reviewed model; this minimal example does not prescribe one or generate occurrences.
- Keep the original image and field evidence available during review, subject to the project's privacy design. Do not automatically publish source photos or contact information.
- Extracted text and links are untrusted input. Render text safely and validate links and uploaded files before enabling those features.

The example renderer is intentionally small. It demonstrates presentation and missing values; it is not a comprehensive validator or a publication eligibility checker.
