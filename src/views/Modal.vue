<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
console.log(route.params.id);


const postBlog = JSON.parse(localStorage.getItem('posts'))
const currentBlog = computed(()=>{
  return postBlog.find((e)=>e.id === Number(route.params.id))
})
console.log(postBlog);




</script>


<template>

<section id="modal-overlay" >
  <div class="modal">
    <h1>{{ currentBlog.title }}</h1>
    <p>{{ currentBlog.body }}</p>

    <div class="infos">
      <span>👍 {{ currentBlog.reactions.likes }}</span>
      <span>Views: {{ currentBlog.views }}</span>
      <RouterLink to='/blog'><button >Retour au blog</button></RouterLink>
    </div>
  </div>
</section>

</template>


<style scoped>
#modal-overlay {
  min-height: 90vh;
  background: #f5f6fa;
  display: flex;
  justify-content: center;
  padding: 5rem 3rem;
}

.modal {
  width: 40%;
  height: fit-content;
  max-width: 900px;
  background: #ffffff;
  padding: 5rem;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.modal h1 {
  font-size: 2.4rem;
  margin-bottom: 1.5rem;
  color: #1e1e1e;
}

.modal p {
  font-size: 1.05rem;
  line-height: 1.8;
  color: #333;
  margin-bottom: 2.5rem;
}

.infos {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #eee;
  padding-top: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.infos span {
  color: #666;
  font-size: 0.95rem;
}

.infos button {
  background: transparent;
  border: 1px solid #111;
  background-color: rgb(86, 103, 103);
  padding: 0.5rem 1.3rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  color: rgba(255, 255, 255, 0.791);
}

.infos button:hover {
  background: #111;
  color: #fff;
}

/* Responsive */
@media (max-width: 600px) {
  .modal {
    padding: 2rem 1.5rem;
  }

  .modal h1 {
    font-size: 1.8rem;
  }
}


</style>