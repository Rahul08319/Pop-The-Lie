interface PlayableSaveData {
  version: 1;
  highScore: number;
  leaderboard: unknown[];
  savedAt: string;
}

let loadPromise: Promise<PlayableSaveData | null> | null = null;
let loadCompleted = false;
let playablesGame: typeof ytgame | undefined;

function getPlayables(): typeof ytgame | undefined {
  if (typeof ytgame !== 'undefined' && ytgame.IN_PLAYABLES_ENV) {
    return ytgame;
  }
  return undefined;
}

export function isInPlayablesEnvironment(): boolean {
  return Boolean(getPlayables());
}

export function initializePlayablesSdk(): Promise<PlayableSaveData | null> {
  playablesGame = getPlayables();

  if (!playablesGame) {
    loadCompleted = true;
    return Promise.resolve(null);
  }

  window.addEventListener('error', () => playablesGame?.health.logError());
  window.addEventListener('unhandledrejection', () => playablesGame?.health.logError());

  playablesGame.game.firstFrameReady();

  loadPromise = playablesGame.game.loadData()
    .then((serialized) => {
      if (!serialized) return null;
      const parsed = JSON.parse(serialized) as Partial<PlayableSaveData>;
      if (parsed.version !== 1) return null;

      const highScore = Number.isSafeInteger(parsed.highScore) ? Math.max(0, parsed.highScore as number) : 0;
      const leaderboard = Array.isArray(parsed.leaderboard) ? parsed.leaderboard : [];

      if (highScore > 0) {
        const localHighScore = Number.parseInt(localStorage.getItem('popTheLie_highScore') || '0', 10) || 0;
        localStorage.setItem('popTheLie_highScore', String(Math.max(localHighScore, highScore)));
      }
      if (leaderboard.length > 0) {
        localStorage.setItem('popTheLie_leaderboard', JSON.stringify(leaderboard));
      }
      return { version: 1, highScore, leaderboard, savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : '' };
    })
    .catch((error) => {
      playablesGame?.health.logWarning();
      console.warn('Unable to load Playables cloud save', error);
      return null;
    })
    .finally(() => {
      loadCompleted = true;
    });

  loadPromise.then(() => {
    playablesGame?.system.onAudioEnabledChange((enabled) => {
      window.dispatchEvent(new CustomEvent('playables:audio-change', { detail: enabled }));
    });
    playablesGame?.system.onPause(() => {
      void savePlayablesData();
      window.dispatchEvent(new CustomEvent('playables:pause'));
    });
    playablesGame?.system.onResume(() => {
      window.dispatchEvent(new CustomEvent('playables:resume'));
    });

    const initialAudioEnabled = playablesGame?.system.isAudioEnabled() ?? true;
    window.dispatchEvent(new CustomEvent('playables:audio-change', { detail: initialAudioEnabled }));

    requestAnimationFrame(() => {
      requestAnimationFrame(() => playablesGame?.game.gameReady());
    });
  });

  return loadPromise;
}

export async function savePlayablesData(extraData: Partial<PlayableSaveData> = {}): Promise<void> {
  if (!loadCompleted) {
    await loadPromise;
  }

  if (!playablesGame) {
    return;
  }

  const highScore = Number.parseInt(localStorage.getItem('popTheLie_highScore') || '0', 10) || 0;
  let leaderboard: unknown[] = [];
  try {
    const parsed = JSON.parse(localStorage.getItem('popTheLie_leaderboard') || '[]');
    leaderboard = Array.isArray(parsed) ? parsed : [];
  } catch {
    leaderboard = [];
  }

  const data: PlayableSaveData = {
    version: 1,
    highScore: Math.max(highScore, extraData.highScore ?? 0),
    leaderboard,
    savedAt: new Date().toISOString(),
  };
  if (!Number.isSafeInteger(data.highScore) || JSON.stringify(data).length > 3 * 1024 * 1024) {
    playablesGame.health.logWarning();
    return;
  }

  try {
    await playablesGame.game.saveData(JSON.stringify(data));
  } catch (error) {
    playablesGame.health.logWarning();
    console.warn('Unable to save Playables cloud data', error);
  }
}

export async function sendPlayablesBestScore(highScore: number): Promise<void> {
  if (!playablesGame || !Number.isSafeInteger(highScore) || highScore < 0) return;
  try {
    await playablesGame.engagement.sendScore({ value: highScore });
  } catch (error) {
    playablesGame.health.logWarning();
    console.warn('Unable to send Playables score', error);
  }
}

export function getPlayablesLanguage(): Promise<string | null> {
  if (!playablesGame) return Promise.resolve(null);
  return playablesGame.system.getLanguage().catch((error) => {
    playablesGame?.health.logWarning();
    console.warn('Unable to get Playables language', error);
    return null;
  });
}

export async function requestPlayablesInterstitial(): Promise<boolean> {
  if (!playablesGame) return false;
  try {
    await playablesGame.ads.requestInterstitialAd();
    return true;
  } catch (error) {
    playablesGame.health.logWarning();
    console.warn('Interstitial ad unavailable', error);
    return false;
  }
}

export async function requestPlayablesReward(rewardId: string): Promise<boolean> {
  if (!playablesGame) return false;
  try {
    return await playablesGame.ads.requestRewardedAd(rewardId);
  } catch (error) {
    playablesGame.health.logWarning();
    console.warn('Rewarded ad unavailable', error);
    return false;
  }
}
