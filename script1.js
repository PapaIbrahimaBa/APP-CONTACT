const id_c= document.getElementById("id_contact");
const prenom = document.getElementById("prenom");
const nom = document.getElementById("nom");
const Telephone = document.querySelector("#Telephone");
const btnadd = document.getElementById("btn-ajout");
const list = document.getElementById("list-contact");
const recherche=document.getElementById("id_re");
const suivant=document.getElementById("id-suivant");
const precedent=document.getElementById("id-precedent");
let tabListe =0;
let tabContact =[];

suivant.onclick=function(){
    if((tabListe+1)*5<tabContact.length){
    tabListe=tabListe+1;
    listerContact();
    }
}
precedent.onclick=function(){
    if(tabListe>0){
        tabListe=tabListe-1;
        listerContact();
    } 
}
recherche.addEventListener("keyup", () =>{
    listerContact(recherche.value);
})
Telephone.addEventListener("keyup",()=>{
    if(isNaN(Telephone.value)== false && Telephone.value.length == 9){
        Telephone.style.borderColor="green";
    }else{
        Telephone.style.borderColor="red";
    }
})
function supprimer(position){
    if(confirm("Voulez-vous supprimer contact ?")){
        tabContact.splice(position,1);
        console.log(tabContact);
        listerContact();
    }
}
function modifier(position){
    prenom.value=tabContact[position].prenom;
    nom.value=tabContact[position].nom;
    Telephone.value=tabContact[position].Tel;
    btnadd.innerText="Mettre A Jour";
    btnadd.classList.remove("btn-success");
    btnadd.classList.add("btn-warning");
    id_c.value = position;
}
function listerContact(cherche = ""){
    let debut =tabListe*5;
    let fin =tabListe+5;
    let contacts=tabContact.slice(debut,fin);
    list.innerHTML="";
    contacts.forEach((element, index) => {
        if(element.prenom.toLowerCase().includes(cherche.toLowerCase()) || element.nom.toLowerCase().includes(cherche.toLowerCase()) || element.Tel.toLowerCase().includes(cherche.toLowerCase())){
        list.innerHTML += `
        <tr>
        <td>${debut+index + 1}</td>
        <td>${element.prenom}</td>
        <td>${element.nom}</td>
        <td>${element.Tel}</td>
        <td>
        <button class="btn btn-sm btn-outline-warning" onclick="modifier('${index}')">🖍️</button> 
        <button class="btn btn-sm btn-outline-danger" onclick="supprimer('${index}')">❌</button>
        </td>
        </tr>
        `;
        }
    });     
}
btnadd.onclick = function (){
    if(prenom.value.trim() == "" || nom.value.trim() == "" || Telephone.value.trim() == "") {
        alert("Tous les champs sont obligatoires !")
    }else{
        let ct={
            prenom: prenom.value.trim(),
            nom: nom.value.trim(),
            Tel: Telephone.value.trim()
        };    
        if(id_c .value == ""){
             tabContact.push(ct);
        }else{
             tabContact[id_c.value]=ct;
             id_c.value="";
             btnadd.innerText="Ajouter";
             btnadd.classList.remove("btn-warning");
             btnadd.classList.add("btn-success");   
        }
        listerContact();
        prenom.value="";
        nom.value="";
        Telephone.value="";
    }    
}  
