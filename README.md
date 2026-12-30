# BHR AI website

The BHR AI site: one page, built with Next.js 16, TypeScript and Tailwind CSS. Live at https://bhr-ai.vercel.app.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| What | Where |
| --- | --- |
| All words, links and projects | `app/page.tsx` (the lists at the top) |
| Styles | `app/globals.css` |
| Opening scene and film | `components/HeroStage.tsx` |
| Logo | `components/Mark.tsx` |
| Silk pictures and the film | `public/silk` |
| Project screenshots | `public/work` |
| Title, description, share settings | `app/layout.tsx` |

## The design

BHR AI is red. Every project has a colour of its own and one sculpture half covered in silk, rendered in Blender.

- `public/silk/<id>.webp` is the wide picture and `<id>-m.webp` the phone one.
- `--floor` in `globals.css` is the colour each picture fades into on phones.
- Type is Mona Sans (SIL Open Font License, in `app/fonts`).

## Add a project

1. Add an entry to `projects` in `app/page.tsx`.
2. Add `<id>.webp` and `<id>-m.webp` to `public/silk`, and `<id>-d.webp` and `<id>-m.webp` screenshots to `public/work`.
3. Add its `--floor` colour to `globals.css`.

## Security headers

Set in `next.config.mjs`. The content security policy only allows files from this site, so anything loaded from another host needs a rule there first.
