---
title: Pixel portfolio
section: projects
icon: screen
stack: Jekyll · Liquid · CSS
---
I wanted to add a project without editing the homepage. Each Markdown file in `_projects` supplies a title, icon and technology list. A shared include turns those fields into a link.

## A quick check

I renamed a project in its front matter. Both the homepage and the gallery picked up the new name after a build. I used the same approach for [the journal index]({{ '/blog/liquid/' | relative_url }}).