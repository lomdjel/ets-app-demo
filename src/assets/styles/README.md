# Guide d'intégration des styles

## Structure des fichiers CSS

### `auth.css`
Ce fichier contient tous les styles pour les pages d'authentification (Login et Signup).

## Comment intégrer votre design existant

### 1. Si vous avez un fichier CSS existant

Vous pouvez :
- **Option A** : Copier le contenu de votre CSS dans `auth.css` en remplaçant ou complétant les styles existants
- **Option B** : Créer un nouveau fichier (ex: `auth-custom.css`) et l'importer dans `main.js`

```javascript
// Dans src/main.js
import './assets/styles/auth.css'
import './assets/styles/auth-custom.css' // Votre CSS personnalisé
```

### 2. Si vous avez du HTML/JS à intégrer

1. **Pour le HTML** : Adaptez votre HTML aux classes CSS existantes dans `Login.vue` et `Signup.vue`
   - Utilisez les classes : `auth-container`, `auth-title`, `form-group`, `auth-button`, etc.

2. **Pour le JavaScript** : 
   - Les fonctionnalités sont déjà gérées par les composables (`useAuth`, `useUser`)
   - Vous pouvez ajouter des interactions supplémentaires dans les composants Vue

### 3. Classes CSS disponibles

- `.auth-container` - Container principal
- `.auth-title` - Titre de la page
- `.auth-form` - Formulaire
- `.form-group` - Groupe de champs
- `.auth-button` - Bouton de soumission
- `.auth-error` - Message d'erreur
- `.auth-link` - Lien de navigation
- `.auth-link-container` - Container pour les liens

### 4. Personnalisation

Pour personnaliser les couleurs, espacements, etc., modifiez directement `auth.css`. Tous les styles sont bien documentés avec des commentaires.

## Exemple d'intégration

Si vous avez un design avec des classes spécifiques, vous pouvez :

1. Ajouter vos classes personnalisées dans `auth.css`
2. Les utiliser dans les composants Vue en les ajoutant aux éléments existants

```vue
<div class="auth-container your-custom-class">
  <!-- Votre contenu -->
</div>
```


