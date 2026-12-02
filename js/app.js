// =========================================
// 1. DỮ LIỆU PHIM MẪU (ARRAY OF OBJECTS)
// =========================================
const moviesData = [
    {
        id: 1,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Hành động", "Tội phạm", "Chính kịch"],
        rating: 9.0,
        director: "Christopher Nolan",
        actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Khi mối đe dọa mang tên Joker gieo rắc hỗn loạn lên người dân Gotham, Batman phải đối mặt với một trong những thử thách tâm lý và thể chất lớn nhất để chống lại sự bất công."
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
        rating: 8.8,
        director: "Christopher Nolan",
        actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
        poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        description: "Một tên trộm chuyên đánh cắp bí mật thông qua công nghệ chia sẻ giấc mơ được giao nhiệm vụ ngược lại: cấy một ý tưởng vào tiềm thức của một CEO."
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Chính kịch"],
        rating: 8.7,
        director: "Christopher Nolan",
        actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Một nhóm các nhà thám hiểm sử dụng lỗ sâu mới được phát hiện để vượt qua giới hạn du hành vũ trụ của con người nhằm tìm kiếm hành tinh mới cho nhân loại."
    },
    {
        id: 4,
        title: "Titanic",
        year: 1997,
        genres: ["Lãng mạn", "Chính kịch"],
        rating: 7.9,
        director: "James Cameron",
        actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane",
        poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        description: "Một cô gái quý tộc mười bảy tuổi đem lòng yêu một chàng họa sĩ nghèo tốt bụng trên con tàu R.M.S. Titanic sang trọng nhưng định mệnh."
    },
    {
        id: 5,
        title: "Toy Story",
        year: 1995,
        genres: ["Hoạt hình", "Phiêu lưu", "Hài hước"],
        rating: 8.3,
        director: "John Lasseter",
        actors: "Tom Hanks, Tim Allen, Don Rickles",
        poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
        description: "Chàng cao bồi đồ chơi Woody cảm thấy bị đe dọa và ghen tị khi một nhân vật hành động cảnh sát vũ trụ mới mang tên Buzz Lightyear xuất hiện."
    },
    {
        id: 6,
        title: "Terminator 2: Judgment Day",
        year: 1991,
        genres: ["Hành động", "Khoa học viễn tưởng"],
        rating: 8.6,
        director: "James Cameron",
        actors: "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong",
        poster: "https://image.tmdb.org/t/p/w500/5M0j0B18abtBI5gi2RhfjjurTqb.jpg",
        description: "Một người máy cyborg giống hệt kẻ từng thất bại trong việc sát hại Sarah Connor giờ đây phải bảo vệ cậu con trai mười tuổi của cô khỏi một người máy tiên tiến hơn."
    },
    {
        id: 7,
        title: "Spirited Away",
        year: 2001,
        genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"],
        rating: 8.6,
        director: "Hayao Miyazaki",
        actors: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
        poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
        description: "Trong lúc chuyển đến vùng ngoại ô, một cô bé 10 tuổi lạc vào thế giới của các vị thần, phù thủy và linh hồn, nơi con người bị biến thành thú."
    },
    {
        id: 8,
        title: "Parasite",
        year: 2019,
        genres: ["Hài hước", "Chính kịch", "Giật gân"],
        rating: 8.5,
        director: "Bong Joon-ho",
        actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        description: "Lòng tham và sự phân biệt giai cấp đe dọa mối quan hệ cộng sinh mới hình thành giữa gia đình giàu có họ Park và gia tộc nghèo khó họ Kim."
    },
    {
        id: 9,
        title: "The Truman Show",
        year: 1998,
        genres: ["Hài hước", "Chính kịch"],
        rating: 8.2,
        director: "Peter Weir",
        actors: "Jim Carrey, Ed Harris, Laura Linney",
        poster: "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
        description: "Một nhân viên bảo hiểm phát hiện ra toàn bộ cuộc đời mình thực chất là một chương trình truyền hình thực tế được phát sóng 24/7."
    },
    {
        id: 10,
        title: "Top Gun: Maverick",
        year: 2022,
        genres: ["Hành động", "Chính kịch"],
        rating: 8.3,
        director: "Joseph Kosinski",
        actors: "Tom Cruise, Jennifer Connelly, Miles Teller",
        poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
        description: "Sau hơn ba mươi năm phục vụ với tư cách là một trong những phi công hàng đầu của Hải quân, Pete 'Maverick' Mitchell trở lại huấn luyện thế hệ phi công trẻ."
    }
];

// =========================================
// 2. KHAI BÁO CÁC PHẦN TỬ DOM & TRẠNG THÁI
// =========================================
const movieGrid = document.getElementById("movieGrid");
const genreList = document.getElementById("genreList");
const searchInput = document.getElementById("searchInput");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const movieCount = document.getElementById("movieCount");
const emptyState = document.getElementById("emptyState");

// Modal DOM
const movieModal = document.getElementById("movieModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");

// Theme DOM
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

// Trạng thái bộ lọc hiện tại
let selectedGenres = new Set();
let searchKeyword = "";

// =========================================
// 3. CHỨC NĂNG LIGHT / DARK MODE (LOCALSTORAGE)
// =========================================
function initTheme() {
    const savedTheme = localStorage.getItem("movieAppTheme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.checked = true;
        themeLabel.textContent = "Chế độ Tối";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.checked = false;
        themeLabel.textContent = "Chế độ Sáng";
    }
}

themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
        document.body.classList.add("dark-mode");
        themeLabel.textContent = "Chế độ Tối";
        localStorage.setItem("movieAppTheme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        themeLabel.textContent = "Chế độ Sáng";
        localStorage.setItem("movieAppTheme", "light");
    }
});

// =========================================
// 4. TỰ ĐỘNG TẠO CHECKBOX THỂ LOẠI TỪ DỮ LIỆU
// =========================================
function renderGenreFilters() {
    // Trích xuất tất cả thể loại duy nhất (không hard-code)
    const uniqueGenres = new Set();
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => uniqueGenres.add(genre));
    });

    // Sắp xếp theo bảng chữ cái tiếng Việt
    const sortedGenres = Array.from(uniqueGenres).sort((a, b) => a.localeCompare(b, "vi"));

    genreList.innerHTML = "";
    sortedGenres.forEach(genre => {
        const label = document.createElement("label");
        label.className = "genre-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = genre;

        checkbox.addEventListener("change", (e) => {
            if (e.target.checked) {
                selectedGenres.add(genre);
            } else {
                selectedGenres.delete(genre);
            }
            applyFilters();
        });

        const span = document.createElement("span");
        span.textContent = genre;

        label.appendChild(checkbox);
        label.appendChild(span);
        genreList.appendChild(label);
    });
}

// =========================================
// 5. HIỂN THỊ DANH SÁCH CARD PHIM
// =========================================
function renderMovies(movies) {
    movieGrid.innerHTML = "";
    movieCount.textContent = `Hiển thị ${movies.length} phim`;

    if (movies.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    movies.forEach(movie => {
        const card = document.createElement("article");
        card.className = "movie-card";
        card.setAttribute("tabindex", "0");

        card.innerHTML = `
            <img 
                src="${movie.poster}" 
                alt="Poster phim ${movie.title}" 
                class="movie-poster"
                onerror="this.src='https://via.placeholder.com/300x450?text=No+Poster'"
            >
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span class="movie-rating">★ ${movie.rating.toFixed(1)}</span>
                </div>
            </div>
        `;

        // Mở Modal khi nhấp vào thẻ phim
        card.addEventListener("click", () => openMovieModal(movie));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openMovieModal(movie);
            }
        });

        movieGrid.appendChild(card);
    });
}

// =========================================
// 6. TÍCH HỢP BỘ LỌC THỂ LOẠI + TÌM KIẾM
// =========================================
function applyFilters() {
    const keyword = searchKeyword.trim().toLowerCase();

    const filteredMovies = moviesData.filter(movie => {
        // Điều kiện 1: Lọc theo tên phim (chứa từ khóa)
        const matchesKeyword = keyword === "" || movie.title.toLowerCase().includes(keyword);

        // Điều kiện 2: Lọc theo thể loại (nếu có chọn ít nhất 1 thể loại)
        // Phim phải thuộc ít nhất một (hoặc tất cả) thể loại đã chọn. 
        // Dùng .every() nếu muốn phim thỏa mãn TẤT CẢ thể loại đang tick, hoặc .some() nếu thỏa mãn MỘT TRONG CÁC thể loại.
        const matchesGenre = selectedGenres.size === 0 || 
            Array.from(selectedGenres).every(genre => movie.genres.includes(genre));

        return matchesKeyword && matchesGenre;
    });

    renderMovies(filteredMovies);
}

// =========================================
// 7. KỸ THUẬT DEBOUNCE CHO Ô TÌM KIẾM (400ms)
// =========================================
function debounce(func, delay = 400) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

const handleSearchInput = debounce((event) => {
    searchKeyword = event.target.value;
    applyFilters();
}, 400);

searchInput.addEventListener("input", handleSearchInput);

// Nút xóa toàn bộ bộ lọc
clearFiltersBtn.addEventListener("click", () => {
    selectedGenres.clear();
    searchKeyword = "";
    searchInput.value = "";
    const checkboxes = genreList.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    applyFilters();
});

// =========================================
// 8. CỬA SỔ MODAL CHI TIẾT PHIM
// =========================================
function openMovieModal(movie) {
    const genreBadges = movie.genres
        .map(g => `<span class="genre-badge">${g}</span>`)
        .join("");

    modalBody.innerHTML = `
        <img 
            src="${movie.poster}" 
            alt="Poster ${movie.title}" 
            class="modal-poster"
            onerror="this.src='https://via.placeholder.com/300x450?text=No+Poster'"
        >
        <div class="modal-details">
            <h2>${movie.title}</h2>
            <div class="modal-submeta">
                <span><strong>Năm phát hành:</strong> ${movie.year}</span>
                <span><strong>Đánh giá:</strong> ★ ${movie.rating.toFixed(1)} / 10</span>
            </div>
            <div class="modal-genres">${genreBadges}</div>
            <p class="modal-desc">${movie.description}</p>
            <div class="modal-credits">
                <p><strong>Đạo diễn:</strong> ${movie.director}</p>
                <p><strong>Diễn viên chính:</strong> ${movie.actors}</p>
            </div>
        </div>
    `;

    movieModal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Khóa cuộn nền
}

function closeMovieModal() {
    movieModal.classList.add("hidden");
    document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeMovieModal);
modalOverlay.addEventListener("click", closeMovieModal);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !movieModal.classList.contains("hidden")) {
        closeMovieModal();
    }
});

// =========================================
// 9. KHỞI CHẠY ỨNG DỤNG
// =========================================
initTheme();
renderGenreFilters();
renderMovies(moviesData);
