<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const posts = ref(null)
const loading = ref(true)
const error = ref(null)
const dataObj = ref({})
const modalCheck = ref(false)
const currentBlog = ref(null)

onMounted(async () => {
  try {
    const response = await fetch('https://dummyjson.com/posts')
    if (!response.ok) throw new Error('Erreur API')
    const datas = await response.json()
    posts.value = datas.posts
    console.log('composant monté')
    localStorage.setItem('posts', JSON.stringify(posts.value))
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
onUnmounted(() => {
  console.log('composant démonté')
})
</script>

<template>
  <section id="body">
      <RouterView />
    <RouterLink to="/blog/">Infos</RouterLink>
    <RouterLink to="/blog/actubenin">Actualité du Bénin</RouterLink>
    <RouterLink :to="{name: 'actuinter'}">Actualité internationale</RouterLink>

    <h1>Blog</h1>
    <p>Je suis la page du Blog</p>

    <section id="container">
      <p v-if="loading">Chargement...</p>
      <p v-else-if="error">❌ {{ error }}</p>
      <section v-else id="posts-list">
        <article v-for="post in posts" :key="post.id">
          <h1>{{ post.title }}</h1>
          <div>{{ post.body.split(' ').slice(0, 20).join(' ') }}...</div>
          <div class="infos">
            <div>Likes: {{ post.reactions.likes }}</div>
            <div>Views: {{ post.views }}</div>
            <RouterLink :to="{ name: 'myblog', params: { id: post.id } }"
              ><button>lire plus...</button></RouterLink
            >
          </div>
        </article>
      </section>

    
    </section>
  </section>
</template>

<style scoped>
/* Page */
#body {
  max-width: 1100px;
  margin: 0 auto;
  padding: 60px 20px;
  font-family:
    'Inter',
    system-ui,
    -apple-system,
    BlinkMacSystemFont;
  color: #0f172a;
}

/* Page title */
#body > h1 {
  font-size: 2.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

#body > p {
  font-size: 1.05rem;
  color: #64748b;
  margin-bottom: 48px;
}

/* Container */
#container {
  display: grid;
  gap: 24px;
}

/* States */
#container > p {
  font-size: 1rem;
  color: #475569;
}

/* Posts list */
#posts-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 28px;
}

/* Card */
#posts-list article {
  background: #ffffff;
  border-radius: 18px;
  padding: 26px 28px;
  box-shadow:
    0 10px 25px rgba(0, 0, 0, 0.06),
    0 1px 0 rgba(255, 255, 255, 0.7) inset;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
  display: flex;
  flex-direction: column;
}

/* Hover */
#posts-list article:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.12);
}

/* Post title */
#posts-list article h1 {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
  margin-bottom: 10px;
  color: #020617;
}

/* Excerpt */
#posts-list article > div:first-of-type {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #475569;
  margin-bottom: 20px;
}

/* Infos */
.infos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #e2e8f0;
  font-size: 0.85rem;
  color: #64748b;
}

/* Button */
.infos button {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 500;
  color: #2563eb;
  cursor: pointer;
  transition: color 0.2s ease;
}

.infos button:hover {
  color: #1e40af;
  text-decoration: underline;
}
</style>
