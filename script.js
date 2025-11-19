document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const heroSlider = document.querySelector(".hero-slider");
    const featuredBookGrid = document.querySelector("#featured-books .book-grid");
    const nonFictionGrid = document.getElementById("non-fiction-grid");
    const referenceGrid = document.getElementById("reference-grid");
    const searchButton = document.querySelector(".search-container button");

    const allBooks = [
        { title: "Steve Jobs", author: "Walter Isaacson", image: "book1.jpg", category: "non-fiction" },
        { title: "Lunar Storm", author: "Terry Crosby", image: "book2.jpg", category: "featured" },
        { title: "Our Last Summer", author: "Claude Wilson", image: "book3.jpg", category: "featured" },
        { title: "HTML5 and CSS3 for Dummies", author: "Andy Harris", image: "book4.jpg", category: "reference" },
        { title: "Oxford Dictionary of English", author: "Oxford University Press", image: "book5.jpg", category: "reference" },
        { title: "Collins First Atlas", author: "Collins Maps", image: "book6.jpg", category: "reference" },
        { title: "The Love Wager", author: "Lynn Painter", image: "book7.jpg", category: "featured" },
        { title: "A Witch's Guide to Fake Dating", author: "Sarah Hawley", image: "book8.jpg", category: "non-fiction" },
        { title: "The Lonely Hearts Book Club", author: "Lucy Gilmore", image: "book9.jpg", category: "non-fiction" },
    ];

    // --- Loader ---
    setTimeout(() => {
        if(loader) loader.style.display = "none";
    }, 2000);

    // --- Hero Slider ---
    const sliderBooks = allBooks.slice(0, 5);
    let currentSlide = 0;
    const slides = sliderBooks.map(book => {
        const slide = document.createElement("div");
        slide.classList.add("hero-slide");
        slide.style.backgroundImage = `url(${book.image})`;
        return slide;
    });

    if (heroSlider) {
        slides.forEach(slide => heroSlider.appendChild(slide));
        const showSlide = (n) => {
            slides.forEach((slide, index) => {
                slide.style.opacity = (index === n) ? 1 : 0;
            });
        };
        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };
        showSlide(currentSlide);
        setInterval(nextSlide, 5000);
    }

    // --- Book Grid Population ---
    const populateBookGrid = (gridElement, books) => {
        if (!gridElement) return;
        gridElement.innerHTML = ''; // Clear existing content
        books.forEach(book => {
            const bookCard = document.createElement("div");
            bookCard.classList.add("book-card");
            bookCard.innerHTML = `
                <img src="${book.image}" alt="${book.title}">
                <div class="book-card-content">
                    <h3>${book.title}</h3>
                    <p>${book.author}</p>
                    <a href="#">View Details</a>
                </div>
            `;
            gridElement.appendChild(bookCard);
        });
    };

    populateBookGrid(featuredBookGrid, allBooks.filter(b => b.category === 'featured'));
    populateBookGrid(nonFictionGrid, allBooks.filter(b => b.category === 'non-fiction'));
    populateBookGrid(referenceGrid, allBooks.filter(b => b.category === 'reference'));

    // --- Search Placeholder ---
    if (searchButton) {
        searchButton.addEventListener("click", (e) => {
            e.preventDefault(); // Prevent form submission
            alert("Search functionality is not yet implemented.");
        });
    }
});
