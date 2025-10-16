async function fetchData() {
  try {
    const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!postsResponse.ok) throw new Error('Network not responding ' + postsResponse.status)
    const posts = await postsResponse.json()
    console.log('Array of Posts:',posts)

    const usersResponse = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!usersResponse.ok) throw new Error('Network not responding ' + usersResponse.status)
    const users = await usersResponse.json()
    console.log('Array of User Data:',users)

    for (let i = 0; i < posts.length; i++) {
      for (let j = 0; j < users.length; j++) {
        if (posts[i].userId === users[j].id) {
          posts[i].author = users[j].name
          posts[i].email = users[j].email
          break;
        }
      }
    }
    console.log("Merged Posts:", posts)
    return posts
  } catch (error) {
    console.error("Error fetching data:", error)
  }
}

fetchData();


