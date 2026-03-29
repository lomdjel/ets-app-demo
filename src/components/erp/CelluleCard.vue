
<template>
  <div 
    :class="[
      'border rounded-lg p-4 hover:shadow-lg transition-all cursor-pointer',
      isSelected ? 'border-blue-500 border-2' : 'border-gray-200'
    ]"
    @click="handleSelect"
    @dblclick="goToCelluleDetail"
  >
    <h3 class="font-bold text-lg mb-2">{{ cellule.name }}</h3>
    <div class="space-y-2 text-sm">
      <div class="flex justify-between">
        <span class="text-gray-600">Niveau:</span>
        <span class="font-medium">{{ cellule.formattedNiveau }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Statut:</span>
        <span :class="['px-2 py-1 rounded-full text-xs font-medium', cellule.statutFormatted.class]">
          {{ cellule.statutFormatted.label }}
        </span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Cycle:</span>
        <span class="font-medium">{{ cellule.cycleFormatted }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Dernière vérif:</span>
        <span class="font-medium">{{ cellule.derniereVerificationFormatted }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Type de vérif:</span>
        <span class="font-medium">{{ cellule.type_intervention }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-gray-600">Prochaine:</span>
        <span :class="['font-medium', isOverdue ? 'text-red-600' : '']">
          {{ cellule.prochaineVerificationFormatted }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const props = defineProps({
  cellule: {
    type: Object,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()
const route = useRoute()

const emit = defineEmits(['select'])

/**
 * Gère le simple click : sélectionne la cellule pour afficher l'historique
 */
const handleSelect = () => {
  emit('select', props.cellule)
}

/**
 * Navigue vers la page de détail de la cellule (double click)
 */
const goToCelluleDetail = () => {
  const erpId = route.params.id
  if (erpId && props.cellule.id) {
    router.push(`/erp/${erpId}/cellule/${props.cellule.id}`)
  }
}

/**
 * Vérifie si la prochaine vérification est en retard
 */
const isOverdue = computed(() => {
  if (!props.cellule.prochaine_verification) return false
  
  try {
    const nextDate = new Date(props.cellule.prochaine_verification)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return nextDate < today
  } catch (e) {
    return false
  }
})
</script>

