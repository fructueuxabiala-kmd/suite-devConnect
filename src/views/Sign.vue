

<script setup>
import { ref } from 'vue';

const mail=ref('')
const pass=ref('')
const users=JSON.parse(localStorage.getItem('users'))|| []


function connexion() {
  let result =[users.find((t)=>t.mail==mail.value)] || []
  if (result.length==0) {
    Msg.value="Cet email n'est pas enregistré dans notre base"
  }else{
   let result2= [users.find((t)=>t.pass==pass.value)] || []
  if (result2.length==0) {
    Msg.value= "Vous avez tapé un mauvais mot de passe"
  } else{
    window.location="/blog"
  } 
} 
alert(Msg.value)
}

</script>


<template>
<section id="container-sign">
    <section id="connexion">
        <h1>Sign in</h1>
        <form action="" @submit.prevent="connexion">
        <input type="email" v-model="mail" placeholder="Email">
        <input type="password" v-model="pass" placeholder="Password">

            <input type="submit" value="Se connecter">
       
    
        </form>
         <RouterLink :to="{name: 'login'}">
            Pas de compte? S'inscrire
        </RouterLink>
    </section>
</section>

</template>


<style scoped>
#connexion{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
}
form{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    width: 400px;
    min-height: 200px;
}
form>input{
    width:100%;
    padding: 10px;
}

</style>