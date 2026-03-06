
export const fetchUsers = () => {   
    return fetch("https://jsonplaceholder.typicode.com/users")
    .then(res=> {
        if(!res.ok) {
            throw new Error("HTTP " + res.status);
        }
        return res.json();
    })
    // .then(data =>{
    //     return data;
    // })
    // .catch(err=>console.log(err))
    // .finally(()=>loading = false)
}


export const fetchUserPosts = (userId) => {  
    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    .then(res=> {
        if(!res.ok) {
            throw new Error("HTTP " + res.status);
        }
        return res.json();
    })
}
