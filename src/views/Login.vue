<script setup>
import { reactive, ref } from 'vue';



const nom = ref('');
const mail = ref('');
const password1 = ref('');
const password2 = ref('');
const users = ref([])


function addUser() {
    if (password1.value ===password2.value) {
    let obj = {
        nom: nom.value,
        mail: mail.value,
        password: password1.value,
    }

    users.value.push(obj)
    localStorage.setItem('users', JSON.stringify(users.value))
    nom.value=''
    mail.value=''
    password1.value=''
    password2.value=''
    window.location='/sign'
}
}


</script>


<template>

<section id="container-login">
    <section id="connexion">
        <h1>Inscription</h1>
        <form action="" @submit.prevent="addUser">
            <label for="nom">Nom</label>
        <input type="text" placeholder="nom" id="nom" name="nom" v-model="nom">
            <label for="mail">Email</label>
        <input type="email" placeholder="Email"id="mail" name="mail" v-model="mail">
            <label for="pass1">Mot de pass</label>
        <input type="password" placeholder="mot de pass" id="pass1" name="pass1" v-model="password1">
            <label for="pass2">Confirmer le mot de pass</label>
        <input type="password" placeholder="Confirmer le mot de pass" id="pass2" name="pass2" v-model="password2">
      
            <input type="submit" value="S'inscrire">
 

       
    
        </form>
    </section>
</section>

</template>


<style scoped>
#container-login{
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
}
#connexion{
     display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    width: 400px;
}
form{
      display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;
    text-align: left;
}
input{
    padding: 10px;
}

</style>