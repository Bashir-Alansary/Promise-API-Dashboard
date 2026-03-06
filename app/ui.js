import { fetchUserPosts, fetchUsers } from "./api.js"

// check loader
const checkLoader = (loading) => {
   document.getElementById('loader').style.display= 
   loading? 'block':'none';
}

// start loader
checkLoader(true);

const select = document.getElementById('userSelect');

fetchUsers()
.then(users => {
    for (let i = 0; i < users.length; i++) {
        select.innerHTML += `<option value="${users[i].id}">${users[i].name}</option>`;
    }
})
.catch(err => console.log(err))
.finally(()=>checkLoader(false));

select.addEventListener('change', ()=> {
    checkLoader(true);
    fetchUserPosts(select.value)
    .then(posts => {
        const postsContainer = document.getElementById('postsContainer');
        postsContainer.innerHTML = ""; 

        if (posts.length === 0) {
            postsContainer.innerHTML = "<p>No posts found for this user.</p>";
            return;
        }

        posts.forEach(post => {
            postsContainer.innerHTML += `
                <div class="post" style="border-bottom: 1px solid #ddd; padding: 10px;">
                    <h4>${post.title}</h4>
                    <p>${post.body}</p>
                </div>
            `;
        });
    })
    .catch(err=>console.log(err))
    .finally(()=>checkLoader(false))
})



