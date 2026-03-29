<template>
  <nav class="mb-6" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-2 text-sm">
      <li>
        <router-link
          to="/"
          class="text-gray-500 hover:text-gray-700 transition duration-200 flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span class="ml-1">Accueil</span>
        </router-link>
      </li>
      <li v-for="(item, index) in items" :key="index">
        <div class="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
stroke-linecap="round" stroke-linejoin="round" class="text-gray-400 mx-2">
            <path d="m9 18 6-6-6-6"/>
          </svg>
          <router-link
            v-if="item.to && index < items.length - 1"
            :to="item.to"
            class="text-gray-500 hover:text-gray-700 transition duration-200"
          >
            {{ item.label }}
          </router-link>
          <span
            v-else
            class="text-gray-900 font-medium"
            :aria-current="index === items.length - 1 ? 'page' : undefined"
          >
            {{ item.label }}
          </span>
        </div>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    validator: (items) => {
      return items.every(item => item.label && typeof item.label === 'string')
    }
  }
})
</script>
