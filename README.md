# Kalindu Tennakoon

Static academic portfolio for [kalindusalith115-dot/kalindu115.github.io](https://github.com/kalindusalith115-dot/kalindu115.github.io). Open `index.html` in a browser. All styling, images, fonts, icons and the CV are local. There is no build step, analytics service or contact form backend.

## Publish with GitHub Pages

1. Extract the website ZIP. Open the [repository](https://github.com/kalindusalith115-dot/kalindu115.github.io) and select the `main` branch.
2. Choose **Add file → Upload files**. Drag the extracted **contents** into the upload area, including the whole `assets` folder. Keep `index.html`, `README.md`, `LICENSE` and `assets` together at the repository root. Leave the separate preview file off the server.
3. Check the file list and commit the changes to `main`. If branch protection is enabled, merge the changes through a pull request.
4. Under [Settings → Pages](https://github.com/kalindusalith115-dot/kalindu115.github.io/settings/pages), confirm **Deploy from a branch**, **main** and **/(root)**. Save if you changed the configuration.
5. After the Pages workflow finishes, use **Visit site**. With the default project address, the site is at [kalindusalith115-dot.github.io/kalindu115.github.io/](https://kalindusalith115-dot.github.io/kalindu115.github.io/). Open a study, try a filter and download the CV to check the deployment.

Uploading replaces matching paths. If you want the repository to contain only this version, remove old template images and the unused `assets/js/data.js` from the earlier site. Keep unrelated repository settings, workflow files and any custom domain configuration. With a local clone, replacing the old site files and committing additions and deletions together also works.

[GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the site

- Change profile text, professional links, research, publications and experience directly in `index.html`. The six main sections have uppercase comments. Each entry appears in the source even when JavaScript is disabled.
- To add a project, duplicate a project’s `details` element, assign a unique `id` and choose an existing `data-kind` category. The project count updates automatically.
- Keep stable section IDs for links you have already shared. For example, append `#detonation`, `#publications`, `#education`, `#teaching` or `#skills` to the site address.
- To update the CV, replace `assets/files/Kalindu_Tennakoon_CV.pdf` with a public PDF of the same name and update the page count on the contact page. Everything in the PDF can be downloaded by visitors.
- Use `assets/images` for images. The project images are conceptual illustrations. When replacing them with results, change the relevant image descriptions and captions, including the notices on About and Research. Use images approved for public release.
- Change colors and spacing under `:root` in `assets/css/style.css`. The navigation, theme switch, filtering and email copying are in `assets/js/script.js`. Email opens the visitor’s mail application. When clipboard access is unavailable the copy button selects the address for manual copying.
- If the site moves, update the canonical URL and social preview image URL in the HTML head. Local file references use relative paths.

## Attribution

This project adapts the original vCard template by codewithsadee. The original MIT notice is in `LICENSE`. Inter is bundled under the SIL Open Font License in `assets/fonts/OFL.txt`. The portrait, CV and academic record belong to the researcher. The research illustrations are AI-generated and do not depict actual equipment or experimental observations.

[Florida Tech laboratory profile](https://research.fit.edu/modeling-adv-ems-lab/people/view-profile-210958-en.php) · [ICCMM 2025 proceedings](https://archive.cmb.ac.lk/items/d4f9451d-a714-4a86-bebd-9ea7bacfb831)
