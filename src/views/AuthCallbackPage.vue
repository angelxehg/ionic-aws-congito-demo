<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div id="container">
        <ion-spinner v-if="!error" name="crescent" />
        <p v-if="error">{{ error }}</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonPage, IonSpinner } from '@ionic/vue'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { handleSignInCallback } from '@/auth/authService'

const router = useRouter()
const error = ref('')

onMounted(async () => {
  try {
    await handleSignInCallback()
    router.replace('/home')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Sign-in failed'
  }
})
</script>

<style scoped>
#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}
</style>
