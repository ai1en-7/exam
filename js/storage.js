export function saveuser(name){
    const user_name = localStorage.setItem('username', name)
}

export function load_info(){
    const load_name = localStorage.getItem('username')
    return load_name
}