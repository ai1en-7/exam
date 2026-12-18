
export function normal(user){
    return{
        id: user.id,
        name:user.name,
        username: user.username,
        company: user.company?.name ?? 'Неизвестно',
        email: user.email ?? 'Неизвестно',

        address: user.address?.city ?? 'Неизвестно',
        phone: user.phone ?? 'Неизвестно'
    }
}

export function normalList(list){
    return list.map(normal)
}