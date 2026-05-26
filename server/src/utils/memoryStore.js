const categories = ["Design", "Travel", "Food", "Fashion", "Architecture", "Art", "Nature", "Product"];

const users = [
  {
    _id: "user-zuntra",
    name: "Zuntra Studio",
    username: "zuntra",
    email: "studio@zuntra.local",
    bio: "Curating visual ideas for modern creative teams.",
    avatar: "",
    savedPosts: []
  }
];

const posts = [
  {
    _id: "post-design-1",
    title: "Warm studio corner",
    description: "A calm interior reference with sculptural lines and soft light.",
    imageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
    category: "Design",
    tags: ["interior", "studio"],
    owner: "user-zuntra",
    likes: ["seed-like"],
    comments: [],
    createdAt: new Date().toISOString()
  },
  {
    _id: "post-fashion-1",
    title: "Men clean casual fit",
    description: "A simple menswear reference with crisp proportions and relaxed layers.",
    imageUrl: "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80",
    category: "Fashion",
    tags: ["men", "casual"],
    owner: "user-zuntra",
    likes: [],
    comments: [],
    createdAt: new Date().toISOString()
  },
  {
    _id: "post-fashion-2",
    title: "Women tailored street layers",
    description: "A women's streetwear reference with clean tailoring and everyday styling cues.",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    category: "Fashion",
    tags: ["women", "streetwear"],
    owner: "user-zuntra",
    likes: ["seed-like"],
    comments: [],
    createdAt: new Date().toISOString()
  }
];

function nextId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function publicUser(user) {
  if (!user) return null;
  return {
    _id: user._id,
    id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
    avatar: user.avatar,
    savedPosts: user.savedPosts
  };
}

function publicPost(post) {
  if (!post) return null;
  return {
    ...post,
    owner: publicUser(users.find((user) => user._id === post.owner)),
    comments: post.comments.map((comment) => ({
      ...comment,
      user: publicUser(users.find((user) => user._id === comment.user))
    }))
  };
}

function normalizeUsername(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18) || "zuntra";
}

export const memoryStore = {
  categories,

  findUserById(id) {
    return publicUser(users.find((user) => user._id === id));
  },

  findUserByEmail(email) {
    return publicUser(users.find((user) => user.email === email.toLowerCase()));
  },

  findUserByUsername(username) {
    return publicUser(users.find((user) => user.username === username.toLowerCase()));
  },

  findUserByEmailOrUsername(email, username) {
    const normalizedEmail = email.toLowerCase();
    const normalizedUsername = username.toLowerCase();
    return publicUser(users.find((user) => user.email === normalizedEmail || user.username === normalizedUsername));
  },

  createUser({ name, username, email }) {
    const baseUsername = normalizeUsername(username || email.split("@")[0]);
    let candidate = baseUsername;
    let suffix = 1000;

    while (users.some((user) => user.username === candidate)) {
      candidate = `${baseUsername}${suffix}`;
      suffix += 1;
    }

    const user = {
      _id: nextId("user"),
      name: name || email.split("@")[0] || "Zuntra User",
      username: candidate,
      email: email.toLowerCase(),
      bio: "",
      avatar: "",
      savedPosts: []
    };

    users.push(user);
    return publicUser(user);
  },

  updateUser(id, updates) {
    const user = users.find((item) => item._id === id);
    if (!user) return null;
    user.name = updates.name ?? user.name;
    user.bio = updates.bio ?? user.bio;
    user.avatar = updates.avatar ?? user.avatar;
    return publicUser(user);
  },

  getPosts({ page = 1, limit = 12, search = "", category = "All" }) {
    const normalizedSearch = search.trim().toLowerCase();
    let filtered = posts.filter((post) => {
      const matchesCategory = !category || category === "All" || post.category === category;
      const searchBody = [post.title, post.description, post.category, post.tags.join(" ")].join(" ").toLowerCase();
      const matchesSearch = !normalizedSearch || searchBody.includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });

    filtered = filtered.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    const total = filtered.length;
    const start = (page - 1) * limit;

    return {
      posts: filtered.slice(start, start + limit).map(publicPost),
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      categories
    };
  },

  createPost({ title, description, imageUrl, category, tags, owner }) {
    const post = {
      _id: nextId("post"),
      title,
      description,
      imageUrl,
      category,
      tags,
      owner,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString()
    };
    posts.unshift(post);
    return publicPost(post);
  },

  getPostById(id) {
    return publicPost(posts.find((post) => post._id === id));
  },

  toggleLike(postId, userId) {
    const post = posts.find((item) => item._id === postId);
    if (!post) return null;

    const liked = post.likes.includes(userId);
    post.likes = liked ? post.likes.filter((id) => id !== userId) : [...post.likes, userId];
    return { liked: !liked, likes: post.likes.length };
  },

  toggleSave(postId, userId) {
    const user = users.find((item) => item._id === userId);
    if (!user) return null;

    const saved = user.savedPosts.includes(postId);
    user.savedPosts = saved ? user.savedPosts.filter((id) => id !== postId) : [...user.savedPosts, postId];
    return { saved: !saved, savedPosts: user.savedPosts };
  },

  addComment(postId, userId, body) {
    const post = posts.find((item) => item._id === postId);
    if (!post) return null;

    const comment = {
      _id: nextId("comment"),
      body,
      user: userId,
      createdAt: new Date().toISOString()
    };
    post.comments.push(comment);
    return publicPost(post).comments.at(-1);
  },

  getProfile(username) {
    const user = users.find((item) => item.username === username.toLowerCase());
    if (!user) return null;

    return {
      user: publicUser(user),
      posts: posts.filter((post) => post.owner === user._id).map(publicPost),
      savedPosts: user.savedPosts.map((id) => publicPost(posts.find((post) => post._id === id))).filter(Boolean)
    };
  }
};
