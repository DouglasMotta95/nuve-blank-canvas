<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Store the home opening image in the existing banners table with placement `hero`; use the dedicated principal editor so it cannot affect other placements. Reuse the admin-validated media uploader and existing banner RLS for replacements.
- Load public home banners before rendering through a publishable-key server function and route query; do not use a static image fallback, so admin replacements appear on the first render without old-image flashes.
