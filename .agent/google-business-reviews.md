# Google Business reviews

The official Bulex Loodgieter listing opens at `https://www.google.com/maps?cid=17216941842949991943`. Google Maps showed the business website and phone, plus a write-a-review action, on 1 December 2026. It displayed no rating or review count. The default review CTA uses `https://g.page/r/CQfulwtj3e7uEBI/review`, with the existing `NEXT_PUBLIC_GOOGLE_REVIEW_URL` override available.

The localized review actions sit below the carousel controls or in the empty state. The local Google G identifies the Google Maps link. The existing 30 website reviews have no source URLs, so the Google review bar displays the website count without treating it as a Google rating. When sourced website reviews are present, only their ratings contribute to the average in the new bar. The business entity links to Google Maps via `sameAs`.
