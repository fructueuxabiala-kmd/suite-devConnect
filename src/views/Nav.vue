<script setup>

let tableli=[{title:"Acceuil", path:'/acceuil'},{title:"Services", path:'/services'},{title:"Apropos", path:'/apropos'},{title:"Contact", path:'/contact'}]

</script>


<template>
<section id="sidebar">
    <h1>Dashboard</h1>
     <ul id="list">
      <li v-for="page in tableli" class="pagename" :key="page">

        <RouterLink :to="page.path" >
          {{ page.title }}
        </RouterLink>
      </li>
     </ul>

     <div id="nav-connexion">
       <RouterLink to="/">
         Connexion
       </RouterLink>
        <RouterLink :to="{name: 'login'}">
          Inscription
        </RouterLink>
     </div>
  </section>



</template>


<style scoped>
/* Container */
#sidebar {
  width: 100%;
  padding: 18px 32px;
  background: #020617;
  color: #e5e7eb;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  font-family: 'Inter', system-ui;
}

/* Title */
#sidebar h1 {
  font-size: 1.2rem;
  font-weight: 600;
  white-space: nowrap;
}

/* List */
#list {
  list-style: none;
  display: flex;  
  justify-content: center;            /* 👈 horizontal */
  align-items: center;
  gap: 18px;
  padding: 0;
  margin: 0;
}

/* Items */
.pagename {
  display: flex;
}

/* Links */
.pagename a {
  padding: 8px 14px;
  border-radius: 999px;
  color: #cbd5f5;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: background 0.2s ease, color 0.2s ease;
}

/* Hover */
.pagename a:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

/* Active route */
.pagename a.router-link-active {
  background: #2563eb;
  color: #fff;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.35);
}


</style>