<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>ionic-aws-cognito-demo</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">ionic-aws-cognito-demo</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <strong>Signed in</strong>
        <p>{{ authUser?.profile.email }}</p>
        <ion-button @click="signOut">Sign out</ion-button>
        <ion-button @click="callApi">Call API</ion-button>
        <p v-if="apiResult">{{ apiResult }}</p>
        <p v-if="apiError" class="error">{{ apiError }}</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
import { ref } from 'vue'
import { authUser, signOut } from '@/auth/authService'
import { fetchHelloWorld } from '@/api/helloWorld'

const apiResult = ref('')
const apiError = ref('')

async function callApi() {
  apiError.value = ''
  apiResult.value = ''
  try {
    apiResult.value = await fetchHelloWorld()
  } catch (e) {
    apiError.value = e instanceof Error ? e.message : String(e)
  }
}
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

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;

  color: #8c8c8c;

  margin: 8px 0 16px;
}

#container p.error {
  color: #eb445a;
}
</style>
