# Mirai Feedback — Food Fest Microsite

Mobile-first feedback page for the Mirai stall. Visitors scan a QR code, rate
the 5 flavours, pick a favourite, leave feedback, and suggest what Mirai
should make next. Responses are stored in Supabase.

## 1. Set up Supabase (one time, ~5 minutes)

1. Go to https://supabase.com → sign in → **New project**.
   - Name: `mirai-feedback` (any region close to the event, e.g. Mumbai)
   - Set a database password (save it somewhere, you won't need it daily).
2. Wait for the project to finish provisioning.
3. Open **SQL Editor** (left sidebar) → **New query** → paste the entire
   contents of `supabase.sql` from this repo → **Run**.
4. Open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Security note: the anon key is safe to expose in the browser. Row Level
Security is enabled so the public can only INSERT feedback — nobody can read,
edit, or delete it. You view responses in **Table Editor → feedback**.

## 2. Run locally

```bash
cp .env.local.example .env.local   # then paste your two Supabase values
npm install
npm run dev
```

Open http://localhost:3000 and submit a test entry; check it appears in
Supabase Table Editor.

## 3. Deploy to Vercel

Option A — dashboard (easiest):
1. Push this folder to a GitHub repo.
2. On vercel.com → **Add New → Project** → import the repo.
3. In **Environment Variables**, add both `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Deploy. You'll get a URL like `mirai-feedback.vercel.app`
   (or attach a subdomain like `feedback.yourdomain.com`).

Option B — CLI:
```bash
npx vercel --prod
# add the two env vars when prompted, or via: npx vercel env add
```

## 4. Make the QR code

Any QR generator works. Quick option:
- https://quickchart.io/qr?text=https://YOUR-URL.vercel.app&size=600 —
  open, save the image, print it for the stall.

Tip: print "Scan to rate our flavours 🌰" above the QR.

## 5. Analysing the data later

In Supabase **SQL Editor**, useful queries:

```sql
-- Average rating per flavour
select key as flavour, round(avg((value)::numeric), 2) as avg_rating, count(*) as votes
from feedback, jsonb_each_text(ratings)
group by key order by avg_rating desc;

-- Favourite counts
select favourite_flavour, count(*) from feedback
where favourite_flavour is not null
group by 1 order by 2 desc;

-- All product ideas
select created_at, new_product_ideas from feedback
where new_product_ideas is not null order by created_at desc;
```

You can also export the table as CSV from Table Editor.
