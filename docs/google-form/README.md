# Client reviews: Google Form → home page

Clients write reviews in a Google Form. Their answers land in a Google Sheet.
The home page's **Reviews** section shows a review only when:

1. the client chose **Yes** to "Can I publish this review on samcode.in?", and
2. you typed **yes** in that row's **Approved** column.

With no approved reviews the section shows only the "Write a review" invitation.
No review is ever made up or pre-filled.

## 1. Create the form (once, about 2 minutes)

1. Go to <https://script.google.com>, then click **New project**.
2. Paste in [`create-review-form.gs`](./create-review-form.gs), replacing what's there, and save.
3. Select `createReviewForm` and click **Run**. When Google asks, allow access.
4. Open the **Execution log**. It prints:
   - the form link to send clients
   - the form's edit link
   - the response sheet's link
   - `TESTIMONIALS_SHEET_ID=…` and `NEXT_PUBLIC_REVIEW_FORM_URL=…`

The form asks for: name, role and company, project, the review, a 1–5 "hire again"
score, an optional email (never published), and permission to publish
(with full name and role, first name only, or no).

## 2. Connect it to the site

The site reads the sheet with a Google service account (the same kind `/reviews` uses).

1. In Google Cloud, create a service account, enable the **Google Sheets API**,
   and create a JSON key for it.
2. Share the response sheet with the service account's email, as **Viewer**.
3. Set these in Vercel (or `.env.local`):

   ```
   NEXT_PUBLIC_REVIEW_FORM_URL=<from the log>
   TESTIMONIALS_SHEET_ID=<from the log>
   GOOGLE_SERVICE_ACCOUNT_EMAIL=<service account email>
   GOOGLE_PRIVATE_KEY="<private_key from the JSON key, with its \n>"
   ```

If only `NEXT_PUBLIC_REVIEW_FORM_URL` is set, the button opens the form but
the section won't show reviews. Without either, the button links to `/reviews`.

## 3. Publishing a review

Open the sheet, read the review, and type `yes` under **Approved**. The home
page checks the sheet hourly (`revalidate = 3600` in `src/app/page.tsx`). The
newest approved review is shown large; the rest are listed below it.

A review from somewhere else (an email, a LinkedIn recommendation) can be
pasted word for word into `src/content/testimonials.ts`, if the client agrees.
