import { fakerEN_US as faker } from '@faker-js/faker'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

const seedProject = async (count) => {
  const projects = []

  for (let i = 0; i < count; i++) {
    const name = faker.lorem.words(3)

    projects.push({
      name,
      slug: name.toLowerCase().replace(/ /g, '-'),
      status: 'in-progress',
      collaborators: [],
    })
  }

  await supabase.from('projects').insert(projects)
}

await seedProject(10)
