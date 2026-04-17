import type { User } from "./usersTypes";


export async function getUsers(): Promise<User[]> {

    const response = await fetch("https://jsonplaceholder.typicode.com/users"); 

    if (!response.ok){
        throw new Error(`HTTP hata kodu: ${response.status}`);
    }

    const data: User[] = await response.json();
    return data;

}

export async function getUser(id:number): Promise<User> {

    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`); 

    if (!response.ok){
        throw new Error(`HTTP hata kodu: ${response.status}`);
    }

    const data: User = await response.json();
    return data;

}