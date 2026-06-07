<script setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  captions: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: 'Video lesson'
  }
});

const emit = defineEmits(['ended', 'progress']);
const { t } = useI18n();
const video = ref(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const duration = ref(0);
const currentTime = ref(0);
const playbackRate = ref(1);
const captionsEnabled = ref(true);

const progress = computed(() => (duration.value ? (currentTime.value / duration.value) * 100 : 0));

function formatTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0;
  const mins = Math.floor(safeSeconds / 60);
  const secs = Math.floor(safeSeconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

async function togglePlay() {
  if (!video.value) return;

  if (video.value.paused) {
    await video.value.play().catch(() => undefined);
  } else {
    video.value.pause();
  }
  isPlaying.value = !video.value.paused;
}

function toggleMute() {
  if (!video.value) return;
  video.value.muted = !video.value.muted;
  isMuted.value = video.value.muted;
}

function onLoaded() {
  duration.value = video.value?.duration || 0;
}

function onTimeUpdate() {
  currentTime.value = video.value?.currentTime || 0;
  emit('progress', { position: Math.round(currentTime.value) });
}

function seek(value) {
  if (!video.value || !duration.value) return;
  video.value.currentTime = (Number(value) / 100) * duration.value;
}

function changeSpeed(value) {
  playbackRate.value = Number(value);
  if (video.value) video.value.playbackRate = playbackRate.value;
}

function toggleCaptions(value) {
  captionsEnabled.value = value;
  const tracks = video.value?.textTracks || [];
  [...tracks].forEach((track) => {
    track.mode = value ? 'showing' : 'disabled';
  });
}

function onEnded() {
  isPlaying.value = false;
  emit('ended', { position: Math.round(duration.value) });
}
</script>

<template>
  <section class="video-player" :aria-label="title">
    <video
      ref="video"
      class="video-player__media"
      preload="metadata"
      playsinline
      tabindex="0"
      :src="src"
      :aria-label="title"
      @loadedmetadata="onLoaded"
      @timeupdate="onTimeUpdate"
      @ended="onEnded"
      @keydown.space.prevent="togglePlay"
    >
      <track
        v-if="captions"
        kind="captions"
        srclang="en"
        label="English"
        :src="captions"
        default
      />
    </video>

    <div class="video-player__controls">
      <el-button :aria-label="isPlaying ? t('video.pause') : t('video.play')" @click="togglePlay">
        <el-icon>
          <VideoPause v-if="isPlaying" />
          <VideoPlay v-else />
        </el-icon>
      </el-button>

      <span class="video-player__time">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>

      <el-slider
        class="video-player__slider"
        :model-value="progress"
        :show-tooltip="false"
        :aria-label="title"
        @change="seek"
      />

      <el-button :aria-label="isMuted ? t('video.unmute') : t('video.mute')" @click="toggleMute">
        <el-icon>
          <Mute v-if="isMuted" />
          <Microphone v-else />
        </el-icon>
      </el-button>

      <el-select
        :model-value="playbackRate"
        class="video-player__speed"
        :aria-label="t('video.speed')"
        @change="changeSpeed"
      >
        <el-option :label="'0.75x'" :value="0.75" />
        <el-option :label="'1x'" :value="1" />
        <el-option :label="'1.25x'" :value="1.25" />
        <el-option :label="'1.5x'" :value="1.5" />
      </el-select>

      <el-switch
        v-if="captions"
        :model-value="captionsEnabled"
        :aria-label="t('video.captions')"
        @change="toggleCaptions"
      />
    </div>
  </section>
</template>

<style scoped>
.video-player {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #071b31;
}

.video-player__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  background:
    linear-gradient(135deg, rgba(245, 159, 0, 0.32), rgba(22, 121, 76, 0.34)),
    #071b31;
}

.video-player__controls {
  display: grid;
  grid-template-columns: auto auto minmax(120px, 1fr) auto minmax(96px, auto) auto;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #fff;
}

.video-player__time {
  color: var(--ink);
  font-size: 0.86rem;
  white-space: nowrap;
}

.video-player__slider {
  min-width: 120px;
}

.video-player__speed {
  width: 96px;
}

@media (max-width: 720px) {
  .video-player__controls {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }

  .video-player__time,
  .video-player__speed {
    grid-column: span 1;
  }

  .video-player__slider {
    grid-column: 1 / -1;
  }
}
</style>
