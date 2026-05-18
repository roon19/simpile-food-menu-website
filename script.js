const foods = [

    // ================= MEALS =================

    {
        id: 1,
        category: 'meal',
        img: "img/photo-1612874742237-6526221588e3.jpg",
        youtube: "https://www.youtube.com/results?search_query=pasta+carbonara+recipe",

        en: {
            name: "Pasta Carbonara",
            desc: "Classic Italian pasta.",
            ing: "Spaghetti, Eggs, Cheese, Bacon"
        },

        ar: {
            name: "باستا كربونارا",
            desc: "مكرونة إيطالية كلاسيكية.",
            ing: "سباغيتي، بيض، جبن، بيكون"
        }
    },

    {
        id: 2,
        category: 'meal',
        img: "img/fried chicken.jpg",
        youtube: "https://www.youtube.com/results?search_query=fried+chicken+recipe",

        en: {
            name: "Fried Chicken",
            desc: "Crispy fried chicken.",
            ing: "Chicken, Flour, Spices, Oil"
        },

        ar: {
            name: "فرايد تشكن",
            desc: "دجاج مقلي مقرمش.",
            ing: "دجاج، دقيق، بهارات، زيت"
        }
    },

    {
        id: 3,
        category: 'meal',
        img: "img/stack.jpg",
        youtube: "https://www.youtube.com/results?search_query=steak+recipe",

        en: {
            name: "Steak & Fries",
            desc: "Juicy grilled beef.",
            ing: "Beef, Potatoes, Butter, Rosemary"
        },

        ar: {
            name: "ستيك وبطاطس",
            desc: "لحم مشوي طري.",
            ing: "لحم، بطاطس، زبدة، روزماري"
        }
    },

    {
        id: 4,
        category: 'meal',
        img: "img/bashamel.jpg",
        youtube: "https://www.youtube.com/results?search_query=macarona+bechamel+recipe",

        en: {
            name: "Macarona Bechamel",
            desc: "Egyptian baked pasta.",
            ing: "Pasta, Bechamel Sauce, Meat"
        },

        ar: {
            name: "مكرونة بشاميل",
            desc: "مكرونة بالبشاميل المصرية.",
            ing: "مكرونة، بشاميل، لحم"
        }
    },



    // ================= DESSERTS =================

    {
        id: 5,
        category: 'dessert',
        img: "img/tiramisu.jpg",
        youtube: "https://www.youtube.com/results?search_query=tiramisu+recipe",

        en: {
            name: "Tiramisu",
            desc: "Italian coffee dessert.",
            ing: "Coffee, Mascarpone, Ladyfingers"
        },

        ar: {
            name: "تيراميسو",
            desc: "حلوى القهوة الإيطالية.",
            ing: "قهوة، جبن مسكربون، بسكويت"
        }
    },

    {
        id: 6,
        category: 'dessert',
        img: "img/cookies.jpg",
        youtube: "https://www.youtube.com/results?search_query=cookies+recipe",

        en: {
            name: "Cookies",
            desc: "Fresh baked cookies.",
            ing: "Flour, Chocolate, Butter, Sugar"
        },

        ar: {
            name: "كوكيز",
            desc: "كوكيز طازج ولذيذ.",
            ing: "دقيق، شوكولاتة، زبدة، سكر"
        }
    },

    {
        id: 7,
        category: 'dessert',

        img: "https://images.unsplash.com/photo-1527515545081-5db817172677",

        youtube: "https://www.youtube.com/results?search_query=donuts+recipe",

        en: {
            name: "Donuts",
            desc: "Soft sweet donuts.",
            ing: "Flour, Sugar, Milk, Chocolate"
        },

        ar: {
            name: "دونات",
            desc: "دونات طرية ولذيذة.",
            ing: "دقيق، سكر، حليب، شوكولاتة"
        }
    },

    {
        id: 8,
        category: 'dessert',

        img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",

        youtube: "https://www.youtube.com/results?search_query=ice+cream+recipe",

        en: {
            name: "Ice Cream",
            desc: "Cold creamy dessert.",
            ing: "Milk, Vanilla, Sugar"
        },

        ar: {
            name: "آيس كريم",
            desc: "حلوى باردة كريمية.",
            ing: "حليب، فانيليا، سكر"
        }
    },



    // ================= DRINKS =================

    {
    id: 9,
    category: 'drink',

    img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859",

    youtube: "https://www.youtube.com/results?search_query=lemon+mint+juice",

    en: {
        name: "Lemon Mint",
        desc: "Fresh cold juice.",
        ing: "Lemon, Mint, Sugar, Ice"
    },

    ar: {
        name: "ليمون نعناع",
        desc: "عصير منعش بارد.",
        ing: "ليمون، نعناع، سكر، ثلج"
    }
},
    {
        id: 10,
        category: 'drink',
        img: "img/smothi.jpg",
        youtube: "https://www.youtube.com/results?search_query=smoothie+recipe",

        en: {
            name: "Smoothie",
            desc: "Healthy fruit smoothie.",
            ing: "Strawberries, Banana, Milk"
        },

        ar: {
            name: "سموثي",
            desc: "مشروب فواكه صحي.",
            ing: "فراولة، موز، حليب"
        }
    },

    {
        id: 11,
        category: 'drink',

        img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c",

        youtube: "https://www.youtube.com/results?search_query=iced+coffee+recipe",

        en: {
            name: "Iced Coffee",
            desc: "Cold refreshing coffee.",
            ing: "Coffee, Ice, Milk"
        },

        ar: {
            name: "قهوة مثلجة",
            desc: "قهوة باردة منعشة.",
            ing: "قهوة، ثلج، حليب"
        }
    },

    {
        id: 12,
        category: 'drink',

        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd",

        youtube: "https://www.youtube.com/results?search_query=mojito+recipe",

        en: {
            name: "Mojito",
            desc: "Fresh mint mojito.",
            ing: "Mint, Lemon, Soda"
        },

        ar: {
            name: "موهيتو",
            desc: "موهيتو منعش بالنعناع.",
            ing: "نعناع، ليمون، صودا"
        }
    },

    {
        id: 13,
    category: 'drink',

    img: "https://images.unsplash.com/photo-1613478223719-2ab802602423",

    youtube: "https://www.youtube.com/results?search_query=orange+juice+recipe",

    en: {
        name: "Orange Juice",
        desc: "Fresh orange juice.",
        ing: "Orange, Ice, Sugar"
    },

    ar: {
        name: "عصير برتقال",
        desc: "عصير برتقال طبيعي.",
        ing: "برتقال، ثلج، سكر"
    }
    }

];


let currentLang = 'en';


// ===== Display Foods =====
function displayFoods(items) {

    const grid = document.getElementById("foodGrid");

    grid.innerHTML = "";

    items.forEach(item => {

        const data = item[currentLang];

        grid.innerHTML += `
            <div class="food-card">

                <img src="${item.img}" alt="${data.name}">

                <div class="card-content">

                    <h2 class="food-name">${data.name}</h2>

                    <p>${data.desc}</p>

                    <button onclick="openRecipe(
                        '${data.name}',
                        '${data.desc}',
                        '${data.ing}',
                        '${item.img}',
                        '${item.youtube}'
                    )">

                        ${currentLang === 'en'
                            ? 'View Recipe'
                            : 'عرض الوصفة'}

                    </button>

                </div>
            </div>
        `;
    });
}


// ===== Filter =====
function filterFood(category) {

    if (category === 'all') {
        displayFoods(foods);
    } else {
        const filtered = foods.filter(
            food => food.category === category
        );

        displayFoods(filtered);
    }
}


// ===== Search =====
document.getElementById("searchInput")
.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food[currentLang].name
        .toLowerCase()
        .includes(value)
    );

    displayFoods(filteredFoods);
});


// ===== Open Popup =====
function openRecipe(name, desc, ing, img, youtube) {

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popupTitle").innerText = name;

    document.getElementById("popupDescription").innerText = desc;

    document.getElementById("popupImage").src = img;

    // Ingredients
    const ingList = document.getElementById("popupIngredients");

    ingList.innerHTML = "";

    ing.split(",").forEach(item => {
        ingList.innerHTML += `
            <li>${item.trim()}</li>
        `;
    });

    // YouTube Link
    document.getElementById("youtubeLink").href = youtube;
}


// ===== Close Popup =====
function closePopup() {
    document.getElementById("popup").style.display = "none";
}


// ===== Language Switch =====
document.getElementById("langBtn")
.addEventListener("click", function () {

    currentLang = currentLang === 'en'
        ? 'ar'
        : 'en';

    document.body.className =
        currentLang === 'ar'
        ? 'ar'
        : 'en';

    this.innerText =
        currentLang === 'en'
        ? 'العربية'
        : 'English';

    const UI = {

        en: {
            logo: "Flavoria 🍴",
            all: "All",
            meals: "Meals",
            desserts: "Desserts",
            drinks: "Drinks",
            search: "Search food...",
            ing: "Ingredients:",
            yt: "Watch on YouTube"
        },

        ar: {
            logo: "فلافوريا 🍴",
            all: "الكل",
            meals: "وجبات",
            desserts: "حلويات",
            drinks: "مشروبات",
            search: "ابحث...",
            ing: "المكونات:",
            yt: "شاهد على يوتيوب"
        }
    };

    document.getElementById("logoText").innerText =
        UI[currentLang].logo;

    document.getElementById("btnAll").innerText =
        UI[currentLang].all;

    document.getElementById("btnMeals").innerText =
        UI[currentLang].meals;

    document.getElementById("btnDesserts").innerText =
        UI[currentLang].desserts;

    document.getElementById("btnDrinks").innerText =
        UI[currentLang].drinks;

    document.getElementById("searchInput").placeholder =
        UI[currentLang].search;

    document.getElementById("ingLabel").innerText =
        UI[currentLang].ing;

    document.getElementById("youtubeLink").innerText =
        UI[currentLang].yt;

    displayFoods(foods);
});


// ===== Dark Mode =====
document.getElementById("themeBtn")
.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    this.innerHTML =
        document.body.classList.contains("dark")
        ? "☀️"
        : "🌙";
});


// ===== Start =====
displayFoods(foods);
