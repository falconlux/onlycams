<template>
  <section class="pt-24 pb-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Left Content -->
        <div class="space-y-6">
          <h1 class="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Let Fans Drive Your RC Car — Earn by the Minute
          </h1>
          <p class="text-lg text-gray-600">
            Don't just let fans watch — let them drive. Give your audience real control and unforgettable thrills, while you turn every minute into earnings.
          </p>
          <a
            href="#apply"
            class="inline-block bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-lg transition-colors font-medium text-lg"
          >
            Apply as a Creator
          </a>
        </div>

        <!-- Right Video Player -->
        <div class="relative rounded-lg overflow-hidden shadow-2xl bg-black">
          <video
            ref="videoRef"
            class="w-full aspect-video"
            controls
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='800' height='450' fill='%23000'/%3E%3C/svg%3E"
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>

          <!-- Custom Play Button Overlay -->
          <div
            v-if="!isPlaying"
            @click="playVideo"
            class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer hover:bg-opacity-40 transition-all"
          >
            <div class="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
              <svg class="w-10 h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
              </svg>
            </div>
          </div>

          <!-- Timer Overlay -->
          <div class="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded">
            {{ formatTime(currentTime) }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const videoRef = ref<HTMLVideoElement | null>(null)
const isPlaying = ref(false)
const currentTime = ref(0)

const playVideo = () => {
  if (videoRef.value) {
    videoRef.value.play()
    isPlaying.value = true
  }
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const updateTime = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime
  }
}

const handlePlayPause = () => {
  if (videoRef.value) {
    isPlaying.value = !videoRef.value.paused
  }
}

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.addEventListener('timeupdate', updateTime)
    videoRef.value.addEventListener('play', handlePlayPause)
    videoRef.value.addEventListener('pause', handlePlayPause)
  }
})

onUnmounted(() => {
  if (videoRef.value) {
    videoRef.value.removeEventListener('timeupdate', updateTime)
    videoRef.value.removeEventListener('play', handlePlayPause)
    videoRef.value.removeEventListener('pause', handlePlayPause)
  }
})
</script>
