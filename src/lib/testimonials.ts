import { cache } from 'react';
import { getSheetsClient } from '@/lib/google-sheets';
import local from '@/content/testimonials';

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  project?: string;
}

// Reviews come in through the Google Form (docs/google-form). Its response
// sheet is read here, and a row is shown only when both are true:
//   - the client said yes to publishing it (the form's last question), and
//   - you typed "yes" in the "Approved" column you add to the sheet.
// Columns are found by their header text, not their position, so reordering
// the form's questions or adding sheet columns never breaks the read.

const SHEET_ID = process.env.TESTIMONIALS_SHEET_ID;
const RANGE = process.env.TESTIMONIALS_SHEET_RANGE || 'Form responses 1';

const YES = /^(y|yes|true|1|x|✓|✔)$/i;

function column(headers: string[], ...keys: string[]) {
  return headers.findIndex((h) => keys.some((k) => h.toLowerCase().includes(k)));
}

async function fromSheet(): Promise<Testimonial[]> {
  if (!SHEET_ID) return [];
  const sheets = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({ spreadsheetId: SHEET_ID, range: RANGE });
  const [headers = [], ...rows] = (res.data.values ?? []) as string[][];

  const at = {
    name: column(headers, 'your name', 'name'),
    role: column(headers, 'role'),
    project: column(headers, 'project'),
    quote: column(headers, 'review', 'how did it go', 'feedback'),
    consent: column(headers, 'publish', 'permission', 'consent'),
    approved: column(headers, 'approved'),
  };
  if (at.name < 0 || at.quote < 0 || at.consent < 0 || at.approved < 0) {
    console.warn('[testimonials] Sheet is missing a Name, Review, Publish or Approved column; showing none from it.');
    return [];
  }

  const cell = (row: string[], i: number) => (i < 0 ? '' : String(row[i] ?? '').trim());

  return rows
    .filter((row) => YES.test(cell(row, at.approved)) && /^yes/i.test(cell(row, at.consent)))
    .reverse() // newest first
    .map((row) => {
      const fullName = cell(row, at.name);
      const firstOnly = /first name/i.test(cell(row, at.consent));
      return {
        quote: cell(row, at.quote),
        name: firstOnly ? fullName.split(/\s+/)[0] : fullName,
        role: firstOnly ? undefined : cell(row, at.role) || undefined,
        // The form's project dropdown ends with "Something else"; show no project then.
        project: /^something else$/i.test(cell(row, at.project)) ? undefined : cell(row, at.project) || undefined,
      };
    })
    .filter((t) => t.quote && t.name);
}

/** Approved reviews from the form's sheet, then any pasted into
 *  src/content/testimonials.ts. A sheet that can't be read is skipped, never
 *  an error on the home page. */
export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  let sheet: Testimonial[] = [];
  try {
    sheet = await fromSheet();
  } catch (err) {
    console.warn(`[testimonials] Sheet unavailable — ${err instanceof Error ? err.message : err}`);
  }
  return [...sheet, ...local];
});

/** Where the "Write a review" button goes: the Google Form when its link is
 *  set, otherwise the site's own /reviews page. */
export const REVIEW_FORM_URL = process.env.NEXT_PUBLIC_REVIEW_FORM_URL || '/reviews';
