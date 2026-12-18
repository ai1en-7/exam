import { AllUsers} from "./api.js";
import { normalList } from "./normal.js";
import {showerror, renderusers } from "./ui.js";

let allusers = []

async function load(query = ''){
    try{
        const data = query === '' ? await AllUsers() : "Ничего"
        allusers = normalList(data.users)
        renderusers(allusers)
    } catch (error){
        showerror(error.message)
    }
}
load()