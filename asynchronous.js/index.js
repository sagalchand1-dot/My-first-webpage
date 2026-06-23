// Task 1: Understanding Callbacks
function getUser(id, callback) {
  setTimeout(() => {
    callback({ id: id, name: "Ram" });
  }, 2000);
}
 
console.log("=== Task 1: Basic Callback ===");
getUser(1, (user) => {
  console.log("User name:", user.name);
});
 
 
// Task 2: Callback Hell
function getUserCB(id, callback) {
  setTimeout(() => {
    const user = { id: id, name: "Ram" };
    console.log("\n=== Task 2: Callback Hell ===");
    console.log("User fetched");
    callback(null, user);
  }, 2000);
}
 
function getPostsCB(userId, callback) {
  setTimeout(() => {
    const posts = ["post1", "post2"];
    console.log("Posts fetched");
    callback(null, posts);
  }, 2000);
}
 
function getCommentsCB(postId, callback) {
  setTimeout(() => {
    const comments = ["nice", "good"];
    console.log("Comments fetched");
    callback(null, comments);
  }, 2000);
}
 
// Nested callbacks — hard to read (Callback Hell)
getUserCB(1, (err, user) => {
  if (err) return console.error(err);
  getPostsCB(user.id, (err, posts) => {           // nesting level 1
    if (err) return console.error(err);
    getCommentsCB(posts[0], (err, comments) => {  // nesting level 2
      if (err) return console.error(err);
      console.log("User:", user);
      console.log("Posts:", posts);
      console.log("Comments:", comments);
    });
  });
});
 
 

// Task 3: Promises with .then() / .catch()
function getUserP(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: id, name: "Ram" });
    }, 2000);
  });
}
 
function getPostsP(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["post1", "post2"]);
    }, 2000);
  });
}
 
function getCommentsP(postId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["nice", "good"]);
    }, 2000);
  });
}
 
// Chained and flat — much easier to follow
setTimeout(() => {
  let fetchedUser, fetchedPosts;
 
  console.log("\n=== Task 3: Promises (.then / .catch) ===");
 
  getUserP(1)
    .then((user) => {
      console.log("User fetched");
      fetchedUser = user;
      return getPostsP(user.id);
    })
    .then((posts) => {
      console.log("Posts fetched");
      fetchedPosts = posts;
      return getCommentsP(posts[0]);
    })
    .then((comments) => {
      console.log("Comments fetched");
      console.log("User:", fetchedUser);
      console.log("Posts:", fetchedPosts);
      console.log("Comments:", comments);
    })
    .catch((err) => {
      console.error("Error:", err);
    });
}, 7000);
 
// Task 4: Async / Await 
async function showData() {
  try {
    console.log("\n=== Task 4: Async / Await ===");
 
    const user = await getUserP(1);
    console.log("User fetched");
 
    const posts = await getPostsP(user.id);
    console.log("Posts fetched");
 
    const comments = await getCommentsP(posts[0]);
    console.log("Comments fetched");
 
    console.log("User:", user);
    console.log("Posts:", posts);
    console.log("Comments:", comments);
  } catch (err) {
    console.error("Error:", err);
  }
}
 
setTimeout(showData, 14000);