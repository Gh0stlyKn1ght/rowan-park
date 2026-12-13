# Rowan Park · Student portfolio template

**[Use this template](https://github.com/Gh0stlyKn1ght/rowan-park/generate)** · [Download ZIP](https://github.com/Gh0stlyKn1ght/rowan-park/archive/refs/heads/main.zip) · [First project](#add-your-first-project)

Build a website that shows what you made, how you tested it and what you learned. Rowan Park is a fictional student. The projects, test results and résumé are examples to replace with your own work.

![Rowan's homepage with a pixel-art mountain sunset, recent writing and featured projects](screenshots/home.png)

## Who is this for?

- **Students in grades 8–12** building their first portfolio for a class, robotics team, coding club or independent project. Start by editing Markdown. You can learn HTML and CSS as you customize the design.
- **Teachers and club mentors** looking for a finished example to show before students start. Ask students to trace one project from a problem in the journal to evidence on the project page.
- **Anyone learning Jekyll** who wants to see how a layout, a collection and a Liquid loop work together in a real site.

## Start your own copy

**With a GitHub account** select **Use this template → Create a new repository**. Choose your account and a name such as `my-portfolio`. Keep your copy private while drafting. Edit files in GitHub or clone your new repository to work locally.

**Without an account** download the ZIP above, extract it and open the folder in your editor. You can build the entire portfolio on your computer and submit a ZIP of your work.

### Preview locally

Install [Ruby and Jekyll prerequisites](https://jekyllrb.com/docs/installation/) and Bundler. Open a terminal in the folder containing `Gemfile` and run these commands.

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Save an edit and refresh the page. Restart the server after changing `_config.yml`. The artwork and browser editor are already built. You do not need Node.js to run the site.

## Make it yours

| What you want to change | Where to start |
| --- | --- |
| Name in the header and greeting | Set `title` in [\_config.yml](_config.yml). The greeting uses the first word. |
| Introduction and homepage | [index.html](index.html) |
| Background, skills and résumé | [about.md](about.md), [skills.md](skills.md), [resume.md](resume.md) |
| Project gallery | [\_projects/](_projects/) |
| Dated progress notes | [\_journal/](_journal/) |
| Technical articles | [\_posts/](_posts/) |
| Colors and layout | [assets/site.css](assets/site.css) |
| Navigation | [\_data/menu.yml](_data/menu.yml) |

### Add your first project

Create `_projects/first-build.md`. Copy this example, then replace the questions with your own observations.

```markdown
---
title: My first build
section: projects
icon: screen
stack: HTML · CSS
---

What did you build and who can use it?

## Test

What did you expect? What happened when you tried it?

## Next change

What would you change based on that result?
```

Refresh **Projects**. Your new card should link to its own page. The available icons are `screen`, `rover` and `sound`.

![Three project cards with icons and technology labels](screenshots/projects.png)

### Turn a problem into two kinds of writing

The example rover misses a corner. A **journal entry** records the change in sensor spacing and the result of five runs. A **technical article** teaches someone else how to reproduce a solution.

1. Duplicate a file in `_journal/`. Give it a unique filename, update the title, date and summary, then describe one decision and the evidence behind it.
2. Duplicate a file in `_posts/`. Name it `YYYY-MM-DD-short-title.md` and match the date in the file. Use a current or past date. Include a small example and a way to check the result.
3. Check **All writing** from the homepage. Review links in the sample pages before removing examples that refer to each other.

| Build journal | Technical tutorial |
| --- | --- |
| ![Journal showing dated notes and summaries](screenshots/journal.png) | ![A technical article with a CSS grid example](screenshots/tutorial.png) |

### Experiment in the browser

Select **Open IDE**. Change the rover heading, adjust the accent color in CSS and click **Test results**. Try the comments, typing practice, floating editor and fullscreen controls.

![Live HTML editor and running project card side by side](screenshots/editor.png)

The Robotnix editor runs HTML, CSS and JavaScript in a sandbox. Copy your changes before leaving the page. The editor does not save to your repository or run Liquid. Use the local Jekyll server to preview Markdown, layouts and collections.

## Before sharing

<img align="right" width="185" src="screenshots/mobile.png" alt="Mobile homepage with stacked navigation and artwork">

- Use a pseudonym if you prefer. Remove addresses, school schedules, personal contact details and identifying information in screenshots.
- Replace the fictional accomplishments with your own. Check the résumé and project results carefully.
- Test navigation with a keyboard and a phone. Check both themes and describe important images with alt text.
- Run `bundle exec jekyll build` and inspect the generated `_site/` folder. Keep your editable source files.
- Follow your school’s sharing rules. A local submission works without publishing. For an approved [GitHub Pages](https://docs.github.com/en/pages) project site, set `baseurl` to the repository path, such as `"/my-portfolio"`, before building. Use an empty string at a domain root.

<br clear="right">

## Maintainer checks

The optional [Playwright check](smoke.mjs) visits the example pages at 320, 375 and 1366 pixels, tests the editor and refreshes the six screenshots. Run it against the unmodified example with the Jekyll server running in another terminal.

```sh
npm install --no-save --package-lock=false playwright@1.61.1
npx playwright install chromium
node smoke.mjs http://127.0.0.1:4000/
```

The checks expect Rowan’s sample content. Adapt them after customizing your copy. See [third-party notices](assets/THIRD-PARTY-NOTICES.txt) for the bundled editor and syntax theme.
