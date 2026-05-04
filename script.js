const posts = [
    {
        id: 1,
        title: "Boas práticas para componentes acessíveis",
        category: "frontend",
        excerpt: "Entenda como estruturar componentes para melhorar a acessibilidade e oferecer uma experiência consistente em todos os navegadores.",
        author: "Mariana Silva",
        date: "10 de maio de 2026",
    },
    {
        id: 2,
        title: "Estruturando APIs REST em TypeScript",
        category: "backend",
        excerpt: "Aprenda como organizar rotas, tipos e validações usando TypeScript para criar APIs escaláveis e seguras.",
        author: "Rafael Costa",
        date: "8 de maio de 2026",
    },
    {
        id: 3,
        title: "Design responsivo com CSS moderno",
        category: "design",
        excerpt: "Veja técnicas de layout fluido, tipografia e espaçamento que ajudam a criar interfaces chamativas e legíveis em qualquer tela.",
        author: "Aline Souza",
        date: "5 de maio de 2026",
    },
    {
        id: 4,
        title: "Otimizando a performance de páginas web",
        category: "frontend",
        excerpt: "Dicas práticas para reduzir tempo de carregamento, compressão de imagens e comportamento crítico de renderização.",
        author: "Carlos Pereira",
        date: "3 de maio de 2026",
    },
];
const postsGrid = document.querySelector("#postsGrid");
const categoryButtons = document.querySelectorAll(".category-button");
const searchInput = document.querySelector('#searchInput');
function createPostCard(post) {
    const article = document.createElement('article');
    article.className = 'post-card';
    article.innerHTML = `
    <div class="post-meta">
      <span class="post-badge">${post.category}</span>
      <span>${post.date}</span>
    </div>
    <h3>${post.title}</h3>
    <p>${post.excerpt}</p>
    <div class="post-meta">
      <span>Por ${post.author}</span>
    </div>
  `;
    return article;
}
function renderPosts(filteredPosts) {
    if (!postsGrid)
        return;
    postsGrid.innerHTML = '';
    if (filteredPosts.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'Nenhum artigo encontrado. Tente outro termo ou categoria.';
        postsGrid.appendChild(emptyMessage);
        return;
    }
    filteredPosts.forEach((post) => {
        postsGrid.appendChild(createPostCard(post));
    });
}
function getSelectedCategory() {
    const activeButton = document.querySelector('.category-button.active');
    return (activeButton === null || activeButton === void 0 ? void 0 : activeButton.dataset.category) ?? 'all';
}
function filterPosts() {
    const category = getSelectedCategory();
    const searchTerm = (searchInput === null || searchInput === void 0 ? void 0 : searchInput.value.trim().toLowerCase()) ?? '';
    const filtered = posts.filter((post) => {
        const matchesCategory = category === 'all' || post.category === category;
        const matchesSearch = post.title.toLowerCase().includes(searchTerm) || post.excerpt.toLowerCase().includes(searchTerm) || post.category.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
    renderPosts(filtered);
}
function handleCategoryClick(event) {
    const button = event.currentTarget;
    categoryButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    filterPosts();
}
categoryButtons.forEach((button) => {
    button.addEventListener('click', handleCategoryClick);
});
searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener('input', filterPosts);
renderPosts(posts);
