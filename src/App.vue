<script setup lang="ts">
import { supabase } from '@/lib/supabaseClient'
console.log('Supabase Client:', supabase)
</script>

<template>
  <main>
    <RouterView />
  </main>
</template>
