<script setup>
import { ref } from 'vue'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import vueLogo from '../assets/vue.svg'
import './styles.css'

const count = ref(0)
</script>

<template>
  <div :class="['container', { active: count >= 11 }]" id="center">
  <!-- <section > -->
    <div v-if="count<=10">
      <h1>hello world</h1>
      <p>this is something for <code>ALASKA</code></p>

      <button class="counter" @click="count++">
        Count is {{ count }}
      </button>
    </div>
    
      
      <div v-if="count>=11">
        <h1 class="head">🎉 You reached 11:11! 👌</h1>
          <div class="batans">
            <router-link to="/bottle">
              <button>
                COME TO THE BUSINESS 😁
              </button>
            </router-link>
            <button @click="count = 0">
             OR STEP BACK
            </button>
        </div>
      </div>
     
    </div>
</template>

<script>
export default {
  data() {
    return {
      count: 0
    }
  }
}
</script>


