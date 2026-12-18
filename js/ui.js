const list = document.querySelector('.list')

export function showerror(message){
    list.textContent = `Ошибка: ${message}`
}


export function renderusers(users, favorites){
    if (users.length === 0){
        return list.textContent = 'Ничего не найдено'
    }
    list.innerHTML = users.map(user =>{
        const isFav = favorites.includes(user.id)
        return `
        <div class="card" data-id="${user.id}">
            <img src="${user.image}" alt="">
            <div class="info">
                <h4>ФИО: ${user.name} ${user.username}</h4>
                <p>Возраст: ${user.age}</p>
                <p>Должность: ${user.company}</p>
                <p>Email: ${user.email}</p>
                <p>Телефон: ${user.phone}</p>
            </div>
            <button class="fav ${isFav ? "active" : ""}" data-action="fav" data-id="${user.id}">
                ${isFav ? "В избранном" : "В избранное"}
            </button>
        </div>`
    }).join('')
}

export function add_fav(id, favorites){
    favorites.push(id)
}
