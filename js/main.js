import { AllUsers, searchuser} from "./api.js";
import { normalList } from "./normal.js";
import {showerror, renderusers, add_fav} from "./ui.js";
import { saveuser, load_info } from "./storage.js";

let allusers = []
let favorites = []

async function load(query = ''){
    try{
        const data = query === '' ? await AllUsers() : await searchuser(query)
        allusers = normalList(data.users)
        apply()
    } catch (error){
        showerror(error.message)
    }
}

async function apply() {
    const sort = document.querySelector('#sort').value
    const like = document.querySelector('#like').checked
    let result = [...allusers]

    if (sort === 'name'){
        result.sort((a, b)=> a.name.localeCompare(b.name))
    } else if (sort === "age"){
        result.sort((a, b)=> b.age - a.age)
    }

    if (like){
        result = result.filter((user)=> favorites.includes(user.id))
    }
    renderusers(result, favorites)
    like_btn()
}
function like_btn(){
    const btn = document.querySelectorAll('.fav')
    btn.forEach(but =>{
        but.addEventListener('click', ()=>{
            const id = Number(but.dataset.id)
            add_fav(id, favorites)
            apply()
        })
    })
}

const sort = document.querySelector('#sort')
const like = document.querySelector('#like')
sort.addEventListener('change', apply)
like.addEventListener('change', apply)

const search = document.querySelector("#search")

search.addEventListener('input', ()=>{
    const text = document.querySelector("#search").value
    load(text)
})



function add_user(){
    const name = document.querySelector('#name').value
    saveuser(name)
}

function load_user(){
    const user = load_info()
    const forma = document.querySelector('.forma')
    const user_blok = document.querySelector('.user')
    const profil = document.querySelector('.profil')
    const list = document.querySelector('.list')
    if (user){
        profil.textContent = user
        forma.classList.add('hidden')
        user_blok.classList.remove('hidden')
        list.classList.remove('hidden')
    }else{
        profil.textContent= ''
        forma.classList.remove('hidden')
        user_blok.classList.add('hidden')
        list.classList.add('hidden')
    }
}


const exit = document.querySelector('.exit')

exit.addEventListener('click', ()=>{
    localStorage.removeItem('username')
    load_user()
})

const voyti = document.querySelector('.btn')
voyti.addEventListener('click', ()=>{
    add_user()
    load_user()
})

load()
load_user()