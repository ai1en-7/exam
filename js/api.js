const BASE = 'https://dummyjson.com'
async function request(url) {
    const responce = await fetch(url)
    if (!responce.ok){
        return `Ошибка ${responce.status}`
    } 
    const data = await responce.json()
    return data
}

export async function AllUsers(){
    return await request(`${BASE}/users`)
}
