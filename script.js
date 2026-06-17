// Mock Data
const continueWatchingData = [
    { title: "Arcane: League of Legends", ep: "S1:E6", progress: "55%", bg: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?w=400&q=80" },
    { title: "Blade Runner 2049", ep: "1h 25min", progress: "55%", bg: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80" },
    { title: "The Martian", ep: "38min", progress: "34%", bg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80" }
];

const filters = ["Trending", "Adventure", "Action", "Comedy", "Crime", "Drama", "Fantasy", "Horror"];

const moviesData = [
    { title: "Lilo & Stitch", year: "2025", rating: "7.2", poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80" },
    { title: "Straume", year: "2024", rating: "7.9", poster: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80" },
    { title: "Mission: Impossible - T...", year: "2025", rating: "8.2", poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&q=80" },
    { title: "Mufasa: The Lion King", year: "2024", rating: "6.6", poster: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&q=80" },
    { title: "Dune: Part Two", year: "2024", rating: "8.5", poster: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&q=80" }
];

const heroData = {
    title: "How to Train Your Dragon",
    tags: ["1h 56min", "Action", "Movie", "2025", "6+"],
    bg: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200&q=80",
    trailerLength: "2:30"
};

// Functions to Render Data
function renderContinueWatching() {
    const container = document.getElementById('cw-container');
    container.innerHTML = continueWatchingData.map(item => `
        <div class="cw-card" style="background-image: url('${item.bg}')">
            <div class="cw-info">
                <div class="cw-title-box">
                    <span class="cw-title" title="${item.title}">${item.title}</span>
                    <span class="cw-meta">${item.ep}</span>
                </div>
                <div class="play-icon">
                    <i class="ph-fill ph-play"></i>
                </div>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${item.progress}"></div>
            </div>
        </div>
    `).join('');
}

function renderHero() {
    const section = document.getElementById('hero-section');
    section.innerHTML = `
        <div class="hero-card" style="background-image: url('${heroData.bg}')">
            <div class="hero-content">
                <div class="hero-tags">
                    ${heroData.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <h1 class="hero-title">${heroData.title}</h1>
                <div class="hero-actions">
                    <button class="btn-play">
                        <i class="ph-fill ph-play-circle"></i> Play trailer <span class="time">${heroData.trailerLength}</span>
                    </button>
                    <button class="btn-favorite">
                        <i class="ph ph-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderFilters() {
    const container = document.getElementById('filter-container');
    container.innerHTML = filters.map(filter => `
        <button class="filter-btn ${filter === 'Action' ? 'active' : ''}">${filter}</button>
    `).join('');

    // Add click events to make filters active
    const btns = container.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function renderMovieGrid() {
    const container = document.getElementById('movie-grid');
    container.innerHTML = moviesData.map(movie => `
        <div class="movie-card">
            <div class="poster" style="background-image: url('${movie.poster}')"></div>
            <div class="movie-info">
                <div class="movie-title" title="${movie.title}">${movie.title}</div>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span style="color: #666">•</span>
                    <span class="rating"><i class="ph-fill ph-star"></i> ${movie.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderContinueWatching();
    renderHero();
    renderFilters();
    renderMovieGrid();
});
