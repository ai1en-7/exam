
export function normal(user){
    return{
        id: user.id,
        name:user.firstName,
        username: user.lastName,
        company: user.company?.title ?? 'Неизвестно',
        email: user.email ?? 'Неизвестно',
        image: user.image ?? "Неизвестно",

        age: user.age,
        address: user.address?.city ?? 'Неизвестно',
        phone: user.phone ?? 'Неизвестно',
        university: user.university
    }
}

export function normalList(list){
    return list.map(normal)
}