<template>
  <header class="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <a href="#" class="flex items-center gap-2">
            <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"/>
              </svg>
            </div>
            <span class="text-xl font-bold text-primary">OnlyCams</span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <a href="#how-it-works" class="text-gray-700 hover:text-primary transition-colors">How it works</a>
          <a href="#how-creators-start" class="text-gray-700 hover:text-primary transition-colors">How creators start</a>
          <a href="#for-creators" class="text-gray-700 hover:text-primary transition-colors">For Creators</a>
          <a href="#about" class="text-gray-700 hover:text-primary transition-colors">About Us</a>
          <a
            href="#apply"
            class="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-lg transition-colors font-medium"
          >
            Apply
          </a>
        </nav>

        <!-- Mobile Menu Button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!mobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="mobileMenuOpen"
        class="md:hidden py-4 border-t border-gray-200"
      >
        <nav class="flex flex-col gap-4">
          <a href="#how-it-works" @click="mobileMenuOpen = false" class="text-gray-700 hover:text-primary transition-colors">How it works</a>
          <a href="#how-creators-start" @click="mobileMenuOpen = false" class="text-gray-700 hover:text-primary transition-colors">How creators start</a>
          <a href="#for-creators" @click="mobileMenuOpen = false" class="text-gray-700 hover:text-primary transition-colors">For Creators</a>
          <a href="#about" @click="mobileMenuOpen = false" class="text-gray-700 hover:text-primary transition-colors">About Us</a>
          <a
            href="#apply"
            @click="mobileMenuOpen = false"
            class="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-lg transition-colors font-medium text-center"
          >
            Apply
          </a>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>
