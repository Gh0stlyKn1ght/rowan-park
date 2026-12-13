---
title: Trail rover
section: projects
icon: rover
stack: Python · Robotics
---
I built a two-sensor robot to follow a loop of black tape on a white board. Each sensor reports whether it sees tape. When the left sensor finds the line, the controller slows the left wheel so the chassis turns toward it.

## Track test

With a narrower sensor gap the rover completed four of five laps. The missed run happened at a seam. My [journal entry]({{ '/journal/2026-12-11-tape/' | relative_url }}) shows how I checked the sensor spacing.

[Edit the results card in the IDE]({{ '/studio/' | relative_url }}).