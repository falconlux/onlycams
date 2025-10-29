<template>
  <div class="app">
    <Header />
    <main>
      <HeroSection />
      <HowItWorks />
      <HowCreatorsStart />
      <WhyControlMe />
      <AboutUs />
      <ApplyForm />
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
import HeroSection from './components/HeroSection.vue'
import HowItWorks from './components/HowItWorks.vue'
import HowCreatorsStart from './components/HowCreatorsStart.vue'
import WhyControlMe from './components/WhyControlMe.vue'
import AboutUs from './components/AboutUs.vue'
import ApplyForm from './components/ApplyForm.vue'
</script>

<style scoped>
.app {
  min-height: 100vh;
}
</style>
