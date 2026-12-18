const list = document.querySelector('.list')

export function showerror(message){
    list.textContent = `Ошибка: ${message}`
}


export function renderusers(users){
    if (users.length === 0){
        list.textContent = 'Ничего не найдено'
    }
    list.innerHTML = users.map(user =>{
        return `
        <div class="card">
            <h3>ФИО: ${user.name} ${user.username}</h3>
            <h4>Должность: ${user.company}</h4>
            <h4>Email: ${user.email}</h4>
        </div>`
    }).join('')
}
