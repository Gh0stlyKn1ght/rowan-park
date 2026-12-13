---
title: Wave meter
section: projects
icon: sound
stack: JavaScript · Canvas
---
I built a bar display to compare the loud and quiet parts of a recording. Each bar shows the largest absolute sample in a short interval. A negative peak should look as tall as a positive one.

```js
function peak(samples) {
  return samples.reduce((max, n) => Math.max(max, Math.abs(n)), 0);
}
```

The input `[-0.8, 0.2]` gives 0.8. An array of zeroes returns 0. That second case helped me [find a drawing bug]({{ '/journal/2026-12-05-signal/' | relative_url }}).