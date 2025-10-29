<template>
  <section id="apply" class="py-20 bg-white">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl font-bold text-center text-gray-900 mb-6">Apply as a Creator</h2>
      <p class="text-center text-gray-600 mb-12">
        Partner with us and earn money by letting your audience control a RC car during live streams. Complete the form below to apply.
      </p>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- Channel Name -->
        <div>
          <label class="block text-gray-700 font-medium mb-3">Channel Name</label>

          <!-- Platform Radio Buttons -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
            <label
              v-for="platform in platforms"
              :key="platform.value"
              class="flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-all"
              :class="formData.platform === platform.value ? 'border-primary bg-blue-50' : 'border-gray-300 hover:border-gray-400'"
            >
              <input
                type="radio"
                :value="platform.value"
                v-model="formData.platform"
                class="text-primary focus:ring-primary"
              />
              <span class="text-gray-700">{{ platform.label }}</span>
            </label>
          </div>

          <!-- Channel Name Input -->
          <div>
            <label class="block text-gray-700 text-sm mb-2">{{ formData.platform }}:</label>
            <input
              type="text"
              v-model="formData.channelName"
              :placeholder="`Enter ${formData.platform} name`"
              class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              :class="errors.channelName ? 'border-red-500' : 'border-gray-300'"
            />
            <p v-if="errors.channelName" class="text-red-500 text-sm mt-1">{{ errors.channelName }}</p>
          </div>
        </div>

        <!-- Follower Count -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">
            Follower Count
            <span class="text-sm font-normal text-gray-500">(Please select the maximum follower count of a single account, not the combined total of multiple accounts. Unit: K, where 1K = 1000 followers)</span>
          </label>
          <input
            type="number"
            v-model.number="formData.followerCount"
            placeholder="Enter follower count in K"
            class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            :class="errors.followerCount ? 'border-red-500' : 'border-gray-300'"
          />
          <p v-if="errors.followerCount" class="text-red-500 text-sm mt-1">{{ errors.followerCount }}</p>
        </div>

        <!-- Platforms You Stream On -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Platforms You Stream On</label>
          <p class="text-sm text-gray-500 mb-3">Tip: Listing more platforms increases your chances of being selected.</p>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <label
              v-for="platform in streamingPlatforms"
              :key="platform"
              class="flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-all"
              :class="formData.streamingPlatforms.includes(platform) ? 'border-primary bg-blue-50' : 'border-gray-300 hover:border-gray-400'"
            >
              <input
                type="checkbox"
                :value="platform"
                v-model="formData.streamingPlatforms"
                class="text-primary focus:ring-primary rounded"
              />
              <span class="text-gray-700">{{ platform }}</span>
            </label>
          </div>
          <p v-if="errors.streamingPlatforms" class="text-red-500 text-sm mt-1">{{ errors.streamingPlatforms }}</p>
        </div>

        <!-- Email Address -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Email Address</label>
          <input
            type="email"
            v-model="formData.email"
            placeholder="Enter your email"
            class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            :class="errors.email ? 'border-red-500' : 'border-gray-300'"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <!-- Your Message -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Your Message</label>
          <textarea
            v-model="formData.message"
            placeholder="Enter your message"
            rows="5"
            class="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            :class="errors.message ? 'border-red-500' : 'border-gray-300'"
          ></textarea>
          <p v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-lg transition-colors font-medium text-lg"
        >
          Submit Application
        </button>

        <!-- Success Message -->
        <div
          v-if="submitSuccess"
          class="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
        >
          Thank you for your application! We'll review it and get back to you soon.
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

interface FormData {
  platform: string
  channelName: string
  followerCount: number | null
  streamingPlatforms: string[]
  email: string
  message: string
}

interface FormErrors {
  channelName?: string
  followerCount?: string
  streamingPlatforms?: string
  email?: string
  message?: string
}

const platforms = [
  { value: 'TikTok', label: 'TikTok' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'YouTube', label: 'YouTube' },
  { value: 'Twitch', label: 'Twitch' },
  { value: 'OnlyFans', label: 'OnlyFans' },
  { value: 'Other', label: 'Other' },
]

const streamingPlatforms = ['TikTok', 'Instagram', 'YouTube', 'Twitch', 'OnlyFans', 'Other']

const formData = reactive<FormData>({
  platform: 'TikTok',
  channelName: '',
  followerCount: null,
  streamingPlatforms: [],
  email: '',
  message: '',
})

const errors = reactive<FormErrors>({})
const submitSuccess = ref(false)

const validateForm = (): boolean => {
  // Clear previous errors
  Object.keys(errors).forEach(key => delete errors[key as keyof FormErrors])

  let isValid = true

  // Channel Name validation
  if (!formData.channelName.trim()) {
    errors.channelName = 'Channel name is required'
    isValid = false
  }

  // Follower Count validation
  if (!formData.followerCount || formData.followerCount <= 0) {
    errors.followerCount = 'Please enter a valid follower count'
    isValid = false
  }

  // Streaming Platforms validation
  if (formData.streamingPlatforms.length === 0) {
    errors.streamingPlatforms = 'Please select at least one streaming platform'
    isValid = false
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }

  // Message validation
  if (!formData.message.trim()) {
    errors.message = 'Message is required'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (validateForm()) {
    console.log('Form submitted:', formData)
    submitSuccess.value = true

    // Reset form after successful submission
    setTimeout(() => {
      formData.platform = 'TikTok'
      formData.channelName = ''
      formData.followerCount = null
      formData.streamingPlatforms = []
      formData.email = ''
      formData.message = ''
      submitSuccess.value = false
    }, 3000)
  }
}
</script>
