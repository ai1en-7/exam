import { AllUsers, searchuser} from "./api.js";
import { normalList } from "./normal.js";
import {showerror, renderusers, add_fav} from "./ui.js";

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


load()