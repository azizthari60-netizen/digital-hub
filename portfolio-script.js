const portfolioItems = [
    { title: "E-commerce Site", category: "Web Design", image: "/photo/web1.jpeg" },
    { title: "Ad Film", category: "Video Editing", image: "/photo/video1.jpg" },
    { title: "Brand Logo", category: "Graphic Design", image: "/photo/logo.jpeg" },
    // مزید پروجیکٹس یہاں شامل کریں
];

function renderProjects(items) {
    const container = document.getElementById('all-portfolio-grid');
    container.innerHTML = '';
    items.forEach(item => {
        container.innerHTML += `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <img src="${item.image}" class="w-full h-64 object-cover">
                <div class="p-6">
                    <h3 class="text-xl font-bold">${item.title}</h3>
                    <p class="text-blue-600">${item.category}</p>
                </div>
            </div>
        `;
    });
}

function filterProjects(category) {
    if (category === 'All') {
        renderProjects(portfolioItems);
    } else {
        const filtered = portfolioItems.filter(p => p.category === category);
        renderProjects(filtered);
    }
}

// Initial Load
renderProjects(portfolioItems);