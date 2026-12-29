# Portfolio of Soumyakanta Bera

My portfolio site: one short homepage and one page for each of five projects. It is written in React (JSX) and becomes plain HTML when it is built, so it loads fast and can be read without JavaScript.

## How it goes online

The site is at <https://soumyakantabera.github.io>. This branch, `source`, holds the files to change. Every change here is built and put on the branch `main` in about two minutes, and GitHub shows `main` as the website.

## Change something

| What | Where |
|---|---|
| My photo | Save it as `public/photo/photo.jpg`. A vertical picture works best |
| A logo | Replace the file in `public/logos`, with the same name |
| Texts about me, tools, path | `src/data/profile.js` |
| Certificates, courses and links | `src/data/certificates.js`. Put the link in `view`, and the grey certificate icon becomes active |
| Titles and key figures of the projects | `src/data/projects.js` |
| Live Power BI report | Put its public link in `live` in `src/data/projects.js`. While it is empty, the page shows the pictures of the report |
| Excel workbooks | The pages show the files that are in `myprojects`. The sheet that opens first is `sheet` in `src/data/projects.js`. The picture before the click is in `public/excel` |
| My GitHub profile | The text is in the repo [soumyakantabera](https://github.com/soumyakantabera/soumyakantabera). Its pictures come from the same data as the site: `npm run readme` draws them again |
| Long texts and documents of the projects | They come from the READMEs in [myprojects](https://github.com/soumyakantabera/myprojects) |

To take the newest texts and documents from `myprojects`: on GitHub open **Actions, Publish the site, Run workflow**. The key figures and the charts on the site do not change by themselves, so check them if the results of a project change.

## Work on it on a computer

```
npm install
npm run dev        # see it while you change it
npm run build      # writes the finished site in dist
npm run preview    # see the finished site
npm run sync -- ../myprojects   # refresh texts and documents (needs poppler-utils)
npm run readme     # draw the pictures of the profile README again
```

## Credits

Font: IBM Plex Sans (SIL Open Font License). Icons: Phosphor Icons (MIT) and Font Awesome Free (CC BY 4.0). The logos belong to their owners. They only show the tools I use and who issued each certificate.
