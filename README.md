# m0xwi.github.io

William Weller's portfolio, posts and notes. Built by GitHub Pages with Jekyll: push to `master` and the site updates.

## Where things live

| To change | Edit |
|---|---|
| Blog posts | `_posts/YYYY-MM-DD-title.md` |
| Notes | `_notes/<topic>/<note>.md` |
| Unfinished posts | `_drafts/title.md` (not published) |
| Portfolio projects | `_projects/<project>.md` |
| Intro, experience, skills | `index.html`, `portfolio.html` |
| Email, social links | `_config.yml` |
| Look and feel | `assets/css/site.css` |

## Add a note

1. Copy `_templates/note.md` into a folder in `_notes/`, for example `_notes/dsp/fir-filters.md`.
2. Change the title and write.
3. Commit. The note appears in the menu, on the Notes page and in search.

A new folder becomes a new topic by itself. To give it a different display name, add a line to `_data/topics.yml`.

## Add a post

Copy `_templates/post.md` to `_posts/2027-01-31-my-title.md`. The date comes from the file name; a future date stays hidden until the site is next built after that date.

## Edit something

Edit the file, or click "Edit on GitHub" at the top of any post or note.

## Good to know

- Every file must start with the block between the `---` lines, or it won't be published. If a title contains a colon, put it in quotes.
- Maths uses `$$...$$`, both inline and on its own line.
- Text containing `{{` or `{%` must sit between `{% raw %}` and `{% endraw %}`.
- Images go in `images/`: `![Description](/images/file.png)`.

## Preview locally

`docker compose up`, or `bundle install` then `bundle exec jekyll serve --drafts`, and open http://localhost:4000.
