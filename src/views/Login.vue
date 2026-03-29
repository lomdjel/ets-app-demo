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
        <p class="auth-subtitle">Connectez-vous à votre compte</p>
      </div>

      <form class="auth-form" @submit.prevent="handleLogin">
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
          />
        </div>

        <button 
          type="submit" 
          class="auth-button" 
          :disabled="loading"
        >
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>

        <div v-if="error" class="auth-error">{{ error }}</div>

        <div class="auth-forgot-password">
          <button type="button" class="forgot-password-link">
            Mot de passe oublié ?
          </button>
        </div>
      </form>

      <div class="auth-link-container">
        <p>
          Pas de compte ?
          <router-link to="/signup" class="auth-link">Créer un compte</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'
import { UserService } from '../services/user.service.js'

const router = useRouter()
const { login, loading, error } = useAuth()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  try {
    console.log('[Login] Tentative de connexion pour:', email.value)
    await login(email.value, password.value)
    console.log('[Login] Connexion réussie')
    
    // Vérifier si l'utilisateur est admin et rediriger en conséquence
    try {
      console.log('[Login] Vérification du rôle admin...')
      const isAdmin = await UserService.isAdmin(email.value)
      console.log('[Login] Résultat de la vérification admin:', isAdmin)
      
      if (isAdmin) {
        console.log('[Login] Redirection vers /admin')
        router.push('/admin')
      } else {
        console.log('[Login] Redirection vers /')
        router.push('/')
      }
    } catch (roleError) {
      // En cas d'erreur lors de la vérification du rôle, rediriger vers la page d'accueil
      console.error('[Login] Erreur lors de la vérification du rôle:', roleError)
      console.error('[Login] Détails:', roleError.message, roleError.stack)
      router.push('/')
    }
  } catch (err) {
    // L'erreur est déjà gérée par le composable useAuth
    console.error('[Login] Erreur lors de la connexion:', err)
  }
}
</script>

<!-- Les styles sont maintenant dans src/assets/styles/auth.css -->
