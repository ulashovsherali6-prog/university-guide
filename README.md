# University Guide

A multilingual university directory for prospective students. All university
profile information is public and the site supports English, Uzbek, and Russian.
Accounts are optional; only administrators can publish university entries.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, and save.
3. Wait for GitHub Pages to publish the site at
   `https://ulashovsherali6-prog.github.io/university-guide/`.

## Configure Supabase

Run `setup.sql` in the Supabase SQL Editor (rerun it after updates to apply
schema changes). It seeds the German universities and details from the starter
list, including regions, subject areas, and the semester-fee ranges provided.
Verify fee amounts with each university since they can change. Visitors can
read the full profiles without signing in. The **Account** menu in the top
right offers sign-in and account creation. The administrator form lets
administrators add universities and optionally enter QS rankings, ranking
years, and additional information.
After creating and confirming your account, use the
administrator bootstrap statement at the end of `setup.sql` with your account
email. The script adds the `region`, `semester_fee`, ranking, and
additional-information columns and updates the anonymous search function to
return full university profiles and official/application links. Changes remain
restricted to administrators.

In **Authentication → URL Configuration**, set the Site URL to the GitHub Pages
address above and add that same address ending in `index.html` to Redirect URLs.

## Search engine indexing

`robots.txt` allows crawling and points search engines to `sitemap.xml`. After
the public site is available, add it as a property in Google Search Console and
submit `https://ulashovsherali6-prog.github.io/university-guide/sitemap.xml`.
Search engines may take days or weeks to index a new site; indexing cannot be
guaranteed.
