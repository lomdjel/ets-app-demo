<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="container mx-auto px-4 pb-8">
      <!-- Search -->
      <div class="mb-8">
        <input 
          type="text" 
          v-model="searchTerm"
          placeholder="Rechercher un ERP..." 
          class="w-full px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none 
transition"
        >
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-600">Chargement des ERP...</p>
      </div>

      <!-- Error State -->
      <div v-if="error" class="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
        <p class="text-red-800 font-semibold mb-2">Erreur lors du chargement</p>
        <p class="text-red-600 text-sm">{{ error }}</p>
      </div>

      <!-- ERP Grid -->
      <div v-if="!loading && !error" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="erp in filteredErps" 
          :key="erp.id"
          class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
          @click="goToErpDetail(erp.id)"
        >
          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ erp.name }}</h3>
            <p class="text-gray-600 mb-4">{{ erp.fullAddress }}</p>
            
            <div class="space-y-2 mb-4">
              <div class="flex items-center gap-2 text-sm text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
stroke-linecap="round" stroke-linejoin="round">
                  <rect width="18" height="18" x="3" y="3" rx="2"/>
                </svg>
                <span>{{ erp.typeFormatted }}</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
                <span>{{ erp.formattedLevels }}</span>
              </div>
            </div>

            <div class="border-t pt-4 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Total cellules:</span>
                <span class="font-semibold">{{ erp.total_cellules }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Conformes:</span>
                <span class="font-semibold text-green-600">{{ erp.conformesCount }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">En retard:</span>
                <span class="font-semibold text-red-600">{{ erp.enRetardCount }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && !error && filteredErps.length === 0" class="text-center py-12">
        <p class="text-gray-600">{{ searchTerm ? 'Aucun ERP trouvé pour cette recherche.' : 'Aucun ERP disponible.' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useErp } from '../viewmodels/useErp.js'

const router = useRouter()

// Utiliser le ViewModel pour gérer toute la logique ERP
const {
  filteredErps,
  loading,
  error,
  searchTerm,
  fetchErps
} = useErp()

// Navigation vers le détail d'un ERP
const goToErpDetail = (id) => {
  router.push(`/erp/${id}`)
}

// Charger les ERP au montage du composant
onMounted(() => {
  fetchErps()
})
</script>

<!-- Les styles sont gérés par Tailwind CSS via CDN -->
