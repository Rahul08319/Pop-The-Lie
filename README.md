<div align="center">

# 🎈 Pop the Lie

**A fast math challenge where only one rule matters: pop the wrong equation.**

[![Play on GitHub Pages](https://img.shields.io/badge/PLAY-NOW-ffcc00?style=for-the-badge&logo=github&logoColor=17233b)](https://rahul08319.github.io/pop-the-lie/)
[![YouTube Playables](https://img.shields.io/badge/YOUTUBE-PLAYABLES-ff0033?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/playables_portal)
[![License](https://img.shields.io/badge/LICENSE-MIT-2ed3a4?style=for-the-badge)](LICENSE)

</div>

---

## 🎮 Gameplay

Correct equations float upward safely. **Do not pop them.** Pop only balloons containing a false equation before they escape.

| Feature | Details |
|:--|:--|
| 🧠 **Three difficulties** | Easy, Medium, and Hard |
| ⏱️ **Adaptive levels** | Faster spawning and movement as the score rises |
| ❄️ **Freeze** | Pause the balloons for 3 seconds |
| ❤️ **Extra life** | Recover one life |
| ✨ **Double points** | Earn 2× score for 8 seconds |
| 🌍 **Daily Challenge** | Same seeded challenge for every player |
| 🏆 **Leaderboards** | Local score history and YouTube best-score reporting |

---

## 🚀 Live Demo

**GitHub Pages:** https://rahul08319.github.io/pop-the-lie/

The page is deployed automatically whenever `main` is updated.

---

## 🧩 YouTube Playables Integration

The game loads the official SDK before application code and integrates:

- `ytgame.game.firstFrameReady()`
- `ytgame.game.gameReady()`
- `ytgame.IN_PLAYABLES_ENV`
- `ytgame.system.isAudioEnabled()`
- `ytgame.system.onAudioEnabledChange()`
- `ytgame.system.onPause()` and `ytgame.system.onResume()`
- `ytgame.game.loadData()` before `ytgame.game.saveData()`
- `ytgame.engagement.sendScore()`
- `ytgame.health.logError()` and `ytgame.health.logWarning()`
- Interstitial and rewarded ad helpers
- Forward-compatible cloud-save parsing
- No browser Page Visibility API for Playables lifecycle handling

Local development uses the SDK as a no-op and automatically falls back to `localStorage`.

---

## 🛠️ Development

```bash
npm install
npm run dev
npm run test
npm run build
npm run preview
```

The production build is generated in `dist/`.

---

## 📦 Publishing Checklist

Before submitting through the [YouTube Playables Portal](https://www.youtube.com/playables_portal):

1. Open the [Playables Test Suite](https://developers.google.com/youtube/gaming/playables/test_suite).
2. Add the Playables CSP override to Chrome DevTools local overrides.
3. Serve a production build with the SDK script loading before game code.
4. Confirm `firstFrameReady()` fires before `gameReady()`.
5. Confirm the main menu is fully interactive before `gameReady()`.
6. Verify pause/save/resume callbacks and cloud-save recovery.
7. Verify YouTube audio mute and the SDK audio callback.
8. Verify the game at desktop and mobile viewport sizes.
9. Package `dist/` as a playable web build and upload it in the portal.
10. Complete the [Playables interest form](https://docs.google.com/forms/d/e/1FAIpQLSdvdQ0lgIq2369aemj1O6w8R8FwGn9O5ARRGODDDUbVINCRJQ/viewform) with a concise production summary.

### Submission description

> Pop the Lie is a polished, mobile-friendly math balloon game for YouTube Playables. Players identify and pop wrong equations while preserving correct ones across adaptive difficulty levels, daily challenges, power-ups, score tracking, cloud saves, and YouTube SDK lifecycle, audio, score, health, and ad integrations.
