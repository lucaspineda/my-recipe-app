---
description: "Use when working with BigQuery, analytics, data queries, Firestore exports, backfills, survey data, events table, or any data/SQL related questions."
---
# BigQuery Knowledge Base

## Project & Dataset
- GCP Project: `recipe-app-1bbdc`
- BigQuery Dataset: `firestore_export`
- CLI: `bq --project_id=recipe-app-1bbdc query --use_legacy_sql=false '<sql>'`

## Views (preferred for queries)

These are clean views built on top of the raw changelog tables. Use them when they have the columns you need.
Column names differ between views (`events_view` is camelCase, the others snake_case).

| View | Description | Columns |
|------|-------------|---------|
| `firestore_export.events_view` | Analytics events (only `CREATE` rows, so the 463 backfilled `IMPORT` rows are left out) | `document_id`, `createdAt`, `eventName`, `userId`, `userEmail`, `host`, `route`, `trafficSource`, `trafficMedium`, `trafficDetails`, `userPlatform`, `isPWA`, `pageName`, `planId`, `planName`, `recipeId`, `recipeTitle`, `method`, `mealType`, `response`, `platform`, `state`, `metadata` |
| `firestore_export.users_view` | Users (latest state) | `user_id`, `email`, `created_at`, `plan_name`, `plan_id`, `plan_cost`, `recipe_count`, `plan_started_at`, `plan_updated_at` |
| `firestore_export.recipes_view` | Generated recipes | `recipe_id`, `title`, `introduction`, `image_url`, `user_id`, `created_at`, `ingredients_count`, `feedback_count` |
| `firestore_export.survey_responses_view` | Survey answers | `document_id`, `user_id`, `would_pay`, `would_pay_why_not`, `desired_feature`, `rating`, `rating_comment`, `whatsapp`, `created_at`, `synced_at` |
| `firestore_export.recipes_feedback_view` | One row per feedback entry on a recipe | `recipe_id`, `recipe_title`, `recipe_owner_id`, `feedback_type`, `feedback_user_id`, `feedback_timestamp`, `feedback_reason`, `synced_at` |
| `firestore_export.new_users_per_day` | Daily signups (from `users_view`) | `signup_date`, `new_users` |

`events_view` gaps:
- `createdAt` is the export time (`timestamp`), not the event's own `createdAt`. They're usually a second apart.
- It has no column for `landingVariant`, `landingVisitorId` or `metadata.redirectTo`.

For those, query `events_raw_latest` with `JSON_VALUE(data, '$.…')`, as the A/B test query below does.

> Read a view's live definition with `bq show --format=prettyjson firestore_export.events_view`.
> `scripts/create-bigquery-views.sql` does **not** match what is deployed. It defines views named `events`, `users`, … with
> other columns, and none of them exist in BigQuery.

## Raw Tables (underlying data)

The Firestore → BigQuery extension writes every change to a `_raw_changelog` table, and `_raw_latest` is a view of
each live document's latest state. Both have `timestamp`, `operation` (`CREATE`, `UPDATE`, `DELETE`, `IMPORT`),
`document_name`, `document_id`, `event_id`, `data` and `old_data` (JSON strings).

| Table / view | Firestore Collection |
|-------|---------------------|
| `firestore_export.events_raw_changelog` / `events_raw_latest` | `events` |
| `firestore_export.survey_responses_raw_changelog` / `survey_responses_raw_latest` | `survey_responses` |
| `firestore_export.users_raw_changelog` / `users_raw_latest` | `users` |
| `firestore_export.recipes_raw_changelog` / `recipes_raw_latest` | `recipes` |

New documents reach BigQuery within seconds of being written.

## Backfill Command
To import historical Firestore data into BigQuery:
```bash
npx @firebaseextensions/fs-bq-import-collection \
  --project recipe-app-1bbdc \
  --source-collection-path <collection_name> \
  --dataset firestore_export \
  --table-name-prefix <collection_name>
```

## Example Queries

### Survey responses summary
```sql
SELECT
  would_pay,
  desired_feature,
  rating,
  rating_comment,
  whatsapp,
  created_at
FROM `recipe-app-1bbdc.firestore_export.survey_responses_view`
ORDER BY created_at DESC
```

### Event counts by type
```sql
SELECT
  eventName AS event_name,
  COUNT(*) AS count
FROM `recipe-app-1bbdc.firestore_export.events_view`
GROUP BY event_name
ORDER BY count DESC
```

### Active users with plan info
```sql
SELECT
  email,
  plan_id,
  plan_name,
  recipe_count
FROM `recipe-app-1bbdc.firestore_export.users_view`
```

### Recipes per user
```sql
SELECT
  u.email,
  COUNT(r.recipe_id) AS total_recipes
FROM `recipe-app-1bbdc.firestore_export.recipes_view` r
JOIN `recipe-app-1bbdc.firestore_export.users_view` u ON r.user_id = u.user_id
GROUP BY u.email
ORDER BY total_recipes DESC
```

### Survey completion rate
```sql
SELECT
  COUNT(DISTINCT s.user_id) AS surveyed_users,
  COUNT(DISTINCT u.user_id) AS total_users,
  ROUND(COUNT(DISTINCT s.user_id) / COUNT(DISTINCT u.user_id) * 100, 1) AS completion_pct
FROM `recipe-app-1bbdc.firestore_export.users_view` u
LEFT JOIN `recipe-app-1bbdc.firestore_export.survey_responses_view` s ON u.user_id = s.user_id
```

### Traffic sources
```sql
SELECT
  trafficSource AS traffic_source,
  trafficMedium AS traffic_medium,
  COUNT(*) AS events,
  COUNT(DISTINCT userId) AS unique_users
FROM `recipe-app-1bbdc.firestore_export.events_view`
GROUP BY traffic_source, traffic_medium
ORDER BY events DESC
```

### Landing page A/B test
Since Nov 2, 2026, logged-out visitors to `/` get `control` (the previous landing page) or `redesign`, 50/50.
- Every event carries `landingVariant` and `landingVisitorId`. `landingVisitorId` is an anonymous cookie id that links
  a logged-out visit to the signup that follows. A visitor counts once, in the variant of their first visit.
- **Visitor-based rates are only valid from 2026-11-13 19:45 UTC (16:45 Brasília).** Before then, the Firestore rules
  rejected every write from a logged-out visitor, so landing visits and "Gerar Receita" clicks were never saved.
  The `events` rule that allows them went live at 19:44:54 UTC (ruleset `898582e3`).
- `signup` events are written while signed in, so signups per arm were recorded for the whole test.
- "Gerar Receita" while logged out goes to `/signup?redirectTo=/recipe`. The signup page records `redirectTo`, but the
  login page doesn't, so `form_submits` counts signup-page visits only.
- `host = 'chefinhoia.com.br'` drops local dev, which also writes to production Firestore. The excluded visitor id
  was a QA visit made to check the rule.
- **From 2026-11-24 04:08 UTC (revision `my-recipe-app-00080-dsz`) compare the arms from scratch.** Since then:
  - `middleware.ts` assigns the variant on the server, and "/" arrives with the landing page already rendered
    instead of a blank screen. Cloud Run also keeps one instance warm (`min-instances=1`), so visitors no longer
    wait 5+ seconds for a cold start. Both mean more visitors stay long enough to be recorded, so visitor counts
    and rates before and after aren't comparable.
  - The landing `page_visit` is logged once Firebase Auth has loaded, and only when nobody is signed in.
  - `trafficSource`/`trafficMedium` say where a session came from: Google Ads clicks (`gclid`, `gbraid` or
    `wbraid` in the URL) are `google`/`cpc`, with `trafficDetails.clickId` and `campaignId`; search referrers are
    `google`/`organic`, `bing`/`organic`, …; social ones `instagram`/`social`, `youtube`/`social`, …; other sites
    are `<host>`/`referral`. Direct visits are still `organic`/`none`. Before this, ad clicks were mostly logged
    as `organic`/`none` too.
  - Microsoft Clarity sessions carry a `landingVariant` tag, so recordings and heatmaps can be filtered by arm.

```sql
WITH params AS (
  SELECT TIMESTAMP('2026-11-13 19:45:00+00') AS since  -- logged-out events are only saved from here on
),
events AS (
  SELECT
    JSON_VALUE(data, '$.eventName') AS event_name,
    JSON_VALUE(data, '$.userId') AS user_id,
    JSON_VALUE(data, '$.metadata.pageName') AS page_name,
    JSON_VALUE(data, '$.metadata.redirectTo') AS redirect_to,
    JSON_VALUE(data, '$.landingVariant') AS landing_variant,
    JSON_VALUE(data, '$.landingVisitorId') AS landing_visitor_id,
    TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.createdAt._seconds') AS INT64)) AS created_at
  FROM `recipe-app-1bbdc.firestore_export.events_raw_latest`
  WHERE JSON_VALUE(data, '$.host') = 'chefinhoia.com.br'
),
visitors AS (
  SELECT
    landing_visitor_id AS visitor_id,
    ARRAY_AGG(landing_variant ORDER BY created_at LIMIT 1)[OFFSET(0)] AS variant
  FROM events, params
  WHERE event_name = 'page_visit' AND page_name = 'landing' AND created_at >= params.since
    AND landing_variant IS NOT NULL AND landing_visitor_id IS NOT NULL
    AND landing_visitor_id NOT IN ('de26e469-0b80-43d5-9358-743a8202d8f0')  -- QA visits
  GROUP BY visitor_id
),
form_submits AS (  -- clicked "Gerar Receita" while logged out
  SELECT DISTINCT landing_visitor_id AS visitor_id
  FROM events, params
  WHERE event_name = 'page_visit' AND page_name = 'signup' AND redirect_to = '/recipe'
    AND created_at >= params.since
),
signups AS (
  SELECT landing_visitor_id AS visitor_id, ANY_VALUE(user_id) AS user_id
  FROM events, params
  WHERE event_name = 'signup' AND landing_visitor_id IS NOT NULL AND created_at >= params.since
  GROUP BY visitor_id
),
recipe_makers AS (
  SELECT DISTINCT user_id
  FROM events
  WHERE event_name = 'generate_recipes'
)
SELECT
  v.variant,
  COUNT(*) AS visitors,
  COUNT(f.visitor_id) AS form_submits,
  COUNT(s.visitor_id) AS signups,
  COUNT(r.user_id) AS signups_with_recipe,
  ROUND(100 * COUNT(f.visitor_id) / COUNT(*), 2) AS form_submit_rate_pct,
  ROUND(100 * COUNT(s.visitor_id) / COUNT(*), 2) AS signup_rate_pct
FROM visitors v
LEFT JOIN form_submits f ON f.visitor_id = v.visitor_id
LEFT JOIN signups s ON s.visitor_id = v.visitor_id
LEFT JOIN recipe_makers r ON r.user_id = s.user_id
GROUP BY v.variant
ORDER BY v.variant
```

Signups per arm over the whole test (no visitor denominator before Nov 13):
```sql
SELECT
  JSON_VALUE(data, '$.landingVariant') AS variant,
  COUNT(DISTINCT JSON_VALUE(data, '$.userId')) AS signups
FROM `recipe-app-1bbdc.firestore_export.events_raw_latest`
WHERE JSON_VALUE(data, '$.eventName') = 'signup'
  AND JSON_VALUE(data, '$.host') = 'chefinhoia.com.br'
  AND JSON_VALUE(data, '$.landingVariant') IS NOT NULL
  AND TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.createdAt._seconds') AS INT64)) >= TIMESTAMP('2026-11-02')
GROUP BY variant
ORDER BY variant
```

### SEO page "sobras da ceia"
`/sobras-da-ceia` (`app/sobras-da-ceia/`) is the first page built to rank on Google. It logs:
- `page_visit` with `pageName = 'sobras-da-ceia'`, once Firebase Auth has loaded;
- `seo_recipe_cta_click` when a visitor taps one of its recipe buttons, with `metadata.pageName`, `metadata.section`
  (`topo`, `peru`, `chester`, `pernil`, `arroz`, `farofa` or `final`) and `metadata.signedIn`. Logged-out clicks go on
  to `/signup?redirectTo=/recipe`, so they also show up as signup-page visits with `redirectTo = '/recipe'`, like
  "Gerar Receita" on the landing page.

Visitors get the landing A/B cookies here even if they never open `/`: Next.js prefetches `/` for the header logo
link, and `middleware.ts` assigns the variant on that request. The first `page_visit` can come before the cookies are
set, but later events (clicks, signup) carry `landingVariant` and `landingVisitorId`, so a signup can be linked to the
click by `landingVisitorId`. The landing A/B query above only counts visitors with a landing `page_visit`, so these
visitors stay out of it unless they open `/` too; "Signups per arm" does count their signups. Count Google searches in
Search Console.

```sql
SELECT
  DATE(TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.createdAt._seconds') AS INT64)), 'America/Sao_Paulo') AS day,
  COUNTIF(JSON_VALUE(data, '$.eventName') = 'page_visit') AS visits,
  COUNTIF(JSON_VALUE(data, '$.eventName') = 'seo_recipe_cta_click') AS clicks,
  COUNTIF(JSON_VALUE(data, '$.eventName') = 'seo_recipe_cta_click'
    AND JSON_VALUE(data, '$.metadata.signedIn') = 'false') AS logged_out_clicks
FROM `recipe-app-1bbdc.firestore_export.events_raw_latest`
WHERE JSON_VALUE(data, '$.host') = 'chefinhoia.com.br'
  AND JSON_VALUE(data, '$.metadata.pageName') = 'sobras-da-ceia'
GROUP BY day
ORDER BY day
```

### SEO pages "O que fazer com …"
`/o-que-fazer-com` (the hub) and its topic pages (`app/o-que-fazer-com/`, batch 1 since 2026-12: `arroz-que-sobrou`,
`frango-desfiado`, `frango-e-batata`, `carne-moida`, `banana-madura`) log the same events as `/sobras-da-ceia`:
- `page_visit` with `pageName = 'o-que-fazer-com'` on the hub and `'o-que-fazer-com/<slug>'` on a topic page;
- `seo_recipe_cta_click` with `metadata.pageName` (same values), `metadata.section` (`topo`, a recipe id such as
  `bolinho-de-arroz`, the extra section's id such as `feijao-que-sobrou`, or `final`) and `metadata.signedIn`.

Same caveats as `/sobras-da-ceia` about the landing A/B cookies. Per page, per day:

```sql
SELECT
  JSON_VALUE(data, '$.metadata.pageName') AS page,
  DATE(TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.createdAt._seconds') AS INT64)), 'America/Sao_Paulo') AS day,
  COUNTIF(JSON_VALUE(data, '$.eventName') = 'page_visit') AS visits,
  COUNTIF(JSON_VALUE(data, '$.eventName') = 'seo_recipe_cta_click') AS clicks
FROM `recipe-app-1bbdc.firestore_export.events_raw_latest`
WHERE JSON_VALUE(data, '$.host') = 'chefinhoia.com.br'
  AND STARTS_WITH(JSON_VALUE(data, '$.metadata.pageName'), 'o-que-fazer-com')
GROUP BY page, day
ORDER BY day, page
```

Each topic page has one "Nos dados do Chefinho IA" line. They were counted on 2026-12-02 over recipes created before
2026-12-02 (São Paulo time), owner and test accounts left out, by matching the AI's ingredient list (and the title,
for frango e batata). The numbers are counts of AI-written recipes, not of what people typed. To refresh them:

```sql
WITH r AS (
  SELECT LOWER(JSON_VALUE(data, '$.title')) AS t,
    LOWER(TO_JSON_STRING(JSON_QUERY(data, '$.ingredients'))) AS ing
  FROM `recipe-app-1bbdc.firestore_export.recipes_raw_latest`
  WHERE NOT REGEXP_CONTAINS(IFNULL(JSON_VALUE(data, '$.userId'), ''), r'^(W7ULPO|9rH8DC|HD1jfe|pnbCg7|OQjUPA|zc4ogv|NLFB4j|lQweCi|ipMl9v)')
    AND TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.createdAt._seconds') AS INT64)) < TIMESTAMP('2026-12-02', 'America/Sao_Paulo')
), topics AS (
  SELECT 'arroz-que-sobrou' topic, * FROM r WHERE REGEXP_CONTAINS(ing, r'arroz (branco )?(cozido|que sobrou|amanhecido|já cozido|pronto)|sobras? de arroz')
  UNION ALL SELECT 'frango-desfiado', * FROM r WHERE REGEXP_CONTAINS(ing, r'frango (cozido e |cozido |assado e )?desfiado|peito de frango (cozido e )?desfiado')
  UNION ALL SELECT 'frango-e-batata', * FROM r WHERE REGEXP_CONTAINS(t, r'frango') AND REGEXP_CONTAINS(t, r'batata') AND NOT REGEXP_CONTAINS(t, r'batata[ -]doce|batata palha')
  UNION ALL SELECT 'carne-moida', * FROM r WHERE REGEXP_CONTAINS(ing, r'carne mo[ií]da')
  UNION ALL SELECT 'banana-madura', * FROM r WHERE REGEXP_CONTAINS(ing, r'bananas? (bem |muito )?maduras?')
)
SELECT topic, COUNT(*) AS recipes,
  COUNTIF(REGEXP_CONTAINS(ing, r'"[^"]*\bovos?\b')) AS with_egg,
  COUNTIF(REGEXP_CONTAINS(ing, r'queijo|muçarela|mussarela|parmesão|requeijão|cheddar')) AS with_cheese,
  COUNTIF(REGEXP_CONTAINS(ing, r'creme de leite')) AS with_cream,
  COUNTIF(REGEXP_CONTAINS(ing, r'tomate')) AS with_tomato,
  COUNTIF(REGEXP_CONTAINS(ing, r'arroz')) AS with_rice,
  COUNTIF(REGEXP_CONTAINS(t, r'escondidinho')) AS escondidinho,
  COUNTIF(REGEXP_CONTAINS(t, r'panqueca|crepe')) AS panqueca
FROM topics GROUP BY topic ORDER BY recipes DESC
```

On 2026-12-02: arroz 169 recipes (86 with egg, 63 with cheese); frango desfiado 183 (95 cheese, 57 cream); frango e
batata 173 (72 cream, 48 rice); carne moída 372 (208 tomato, 101 escondidinho); banana madura 156 (95 egg, 39 panqueca).

## Notes
- Prefer the views above (`events_view`, `users_view`, `recipes_view`, `survey_responses_view`, …) over the raw tables,
  except when you need a field they don't expose.
- `users_view` reads `users_raw_latest`, so it already has one row per user (latest state)
- If you need raw data: use `JSON_VALUE(data, '$.field')` to extract fields, and filter by `operation = 'CREATE'` for
  documents created by the app (`IMPORT` rows come from the backfill)
- Firestore `serverTimestamp()` is stored as `{_seconds, _nanoseconds}`. Convert it with
  `TIMESTAMP_SECONDS(CAST(JSON_VALUE(data, '$.field._seconds') AS INT64))`
- Firestore rules: anyone, logged out included, may create an `events` document whose shape matches what `trackEvent`
  (`app/lib/analytics.ts`) writes. Nobody may read, update or delete one from a client. Adding a new top-level field to
  `trackEvent` means adding it to the rule's allowed keys too, or those events will be rejected.
