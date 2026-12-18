const BASE = 'https://jsonplaceholder.typicode.com'
async function request(url) {
    const responce = await fetch(url)
    if (!responce.ok){
        return `Ошибка ${responce.status}`
    } else{
        const data = responce.json()
        return data
    }
}

export async function AllUsers(){
    return await request(`${BASE}/users`)
}
