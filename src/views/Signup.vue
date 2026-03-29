<template>
  <div class="auth-page-wrapper">
    <div class="auth-container">
      <div class="auth-header">
        <div class="auth-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
stroke-linecap="round" stroke-linejoin="round" class="auth-icon">
            <rect width="18" height="18" x="3" y="3" rx="2"/>
            <path d="M7 7h10"/>
            <path d="M7 12h10"/>
            <path d="M7 17h10"/>
          </svg>
        </div>
        <h1 class="auth-title">Conformité ERP</h1>
        <p class="auth-subtitle">Créez votre compte</p>
      </div>

      <form class="auth-form" @submit.prevent="handleSignup">
        <div class="form-group">
          <label for="email" class="form-label">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            class="form-input"
            placeholder="votre.email@exemple.fr"
          />
        </div>

        <div class="form-group">
          <label for="password" class="form-label">Mot de passe</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            class="form-input"
            placeholder="••••••••"
            minlength="6"
          />
        </div>

        <div class="form-group">
          <label for="confirmPassword" class="form-label">Confirmer le mot de passe</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            required
            class="form-input"
            placeholder="••••••••"
            minlength="6"
          />
        </div>

        <button 
          type="submit" 
          class="auth-button" 
          :disabled="isLoading"
        >
          {{ isLoading ? 'Création en cours...' : 'Créer le compte' }}
        </button>

        <div v-if="errorMessage" class="auth-error">{{ errorMessage }}</div>
      </form>

      <div class="auth-link-container">
        <p>
          Déjà un compte ?
          <router-link to="/login" class="auth-link">Se connecter</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import { useUser } from '../viewmodels/useUser.js'

const router = useRouter()
const { signup: signupFirebase, loading: authLoading, error: authError } = useAuth()
const { createUser: createUserHasura, loading: userLoading, error: userError } = useUser()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')

// État de chargement combiné
const isLoading = computed(() => authLoading.value || userLoading.value)

// Message d'erreur combiné
const errorMessage = computed(() => authError.value || userError.value)

/**
 * Valide que les mots de passe correspondent
 */
const validatePasswords = () => {
  if (password.value !== confirmPassword.value) {
    throw new Error('Les mots de passe ne correspondent pas')
  }
  if (password.value.length < 6) {
    throw new Error('Le mot de passe doit contenir au moins 6 caractères')
  }
}

/**
 * Gère la création de compte
 * 1. Crée le compte dans Firebase
 * 2. Crée l'utilisateur dans Hasura GraphQL
 */
const handleSignup = async () => {
  try {
    // Validation des mots de passe
    validatePasswords()

    // Étape 1: Créer le compte dans Firebase
    const userCredential = await signupFirebase(email.value, password.value)
    
    if (!userCredential?.user) {
      throw new Error('Erreur lors de la création du compte Firebase')
    }

    // Étape 2: Créer l'utilisateur dans Hasura
    try {
      await createUserHasura(email.value, password.value)
    } catch (hasuraError) {
      // Si la création dans Hasura échoue, on pourrait vouloir supprimer le compte Firebase
      // Pour l'instant, on log l'erreur mais on laisse l'utilisateur connecté
      console.error('Erreur lors de la création dans Hasura, mais le compte Firebase a été créé:', hasuraError)
      // Note: En production, vous pourriez vouloir implémenter un rollback
    }

    // Redirection vers la page d'accueil
    router.push('/')
  } catch (err) {
    // L'erreur est déjà gérée par les composables
    console.error('Erreur lors de la création du compte:', err)
  }
}
</script>

<!-- Les styles sont maintenant dans src/assets/styles/auth.css -->
