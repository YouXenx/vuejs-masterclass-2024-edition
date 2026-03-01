<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'

const projects = ref<any[]>([])

const getProjects = async () => {
  const { data, error } = await supabase.from('projects').select('*')

  if (error) {
    console.error('Error fetching projects:', error)
  } else {
    projects.value = data ?? []
    console.log('Projects:', data)
  }
}

onMounted(() => {
  getProjects()
})
</script>

<template>
  <div>
    <h1>Home Page</h1>

    <!-- Contoh link ke detail project -->
    <RouterLink :to="{ name: 'project-id', params: { id: 1 } }"> Go to Project Details </RouterLink>

    <!-- Tampilkan data -->
    <ul>
      <li v-for="project in projects" :key="project.id">
        {{ project.name }}
      </li>
    </ul>
  </div>
</template>
