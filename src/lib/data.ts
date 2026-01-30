export const restaurantsData = [
    {
        id: 1,
        name: "Burger King",
        rating: 4.5,
        time: "25-30 min",
        deliveryFee: 2.00,
        tags: ["American", "Burgers"],
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
        promoted: true,
        menu: [
            { id: "bk-1", name: "Whopper Meal", description: "Flame-grilled beef patty, topped with tomatoes, fresh cut lettuce, mayo, pickles, a swirl of ketchup, and white onions on a soft sesame seed bun. Served with fries and a drink.", price: 350, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", isVeg: false },
            { id: "bk-2", name: "Chicken Royale", description: "Crispy chicken breast with lettuce and mayo on a sesame seed bun.", price: 250, image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=800&q=80", isVeg: false },
            { id: "bk-3", name: "Veggie Burger", description: "A bean patty with fresh vegetables and our signature sauce.", price: 200, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80", isVeg: true }
        ]
    },
    {
        id: 2,
        name: "Sushi Palace",
        rating: 4.8,
        time: "30-45 min",
        deliveryFee: 0,
        tags: ["Japanese", "Sushi"],
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
        promoted: false,
        menu: [
            { id: "sp-1", name: "Salmon Sashimi", description: "Fresh slices of premium salmon.", price: 450, image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80", isVeg: false },
            { id: "sp-2", name: "California Roll", description: "Crab, avocado, and cucumber rolled in seaweed and rice.", price: 300, image: "https://images.unsplash.com/photo-1617196019294-dcce47794719?w=800&q=80", isVeg: false }
        ]
    },
    {
        id: 3,
        name: "La Pizzeria",
        rating: 4.3,
        time: "20-25 min",
        deliveryFee: 1.50,
        tags: ["Italian", "Pizza"],
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80",
        promoted: false,
        menu: [
            { id: "lp-1", name: "Margherita Pizza", description: "Classic tomato and mozzarella.", price: 350, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80", isVeg: true },
            { id: "lp-2", name: "Pepperoni Feast", description: "Loaded with pepperoni slices.", price: 450, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80", isVeg: false }
        ]
    },
    {
        id: 4,
        name: "Taco Fiesta",
        rating: 4.6,
        time: "15-20 min",
        deliveryFee: 3.00,
        tags: ["Mexican", "Tacos"],
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
        promoted: false,
        menu: [
            { id: "tf-1", name: "Beef Tacos", description: "Seasoned ground beef in crispy shells.", price: 200, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80", isVeg: false }
        ]
    },
    {
        id: 5,
        name: "Green Bowl",
        rating: 4.9,
        time: "15-25 min",
        deliveryFee: 0,
        tags: ["Healthy", "Salads"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        promoted: false,
        menu: [
            { id: "gb-1", name: "Quinoa Salad", description: "Nutritious mix with avocado.", price: 280, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80", isVeg: true }
        ]
    },
    {
        id: 7,
        name: "Morning Bliss",
        rating: 4.7,
        time: "15-25 min",
        deliveryFee: 1.50,
        tags: ["Breakfast", "Coffee", "Bagels"],
        image: "https://images.unsplash.com/photo-1533089862017-5614a957425c?w=800&q=80",
        promoted: true,
        menu: [
            { id: "mb-1", name: "Classic Pancakes", description: "Fluffy stack of pancakes with maple syrup.", price: 220, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", isVeg: true },
            { id: "mb-2", name: "Avocado Toast", description: "Sourdough bread with mashed avocado and poached egg.", price: 280, image: "https://images.unsplash.com/photo-1588137372308-15f75323ca8d?w=800&q=80", isVeg: true },
            { id: "mb-3", name: "Bacon & Egg Bagel", description: "Toasted bagel with crispy bacon and fried egg.", price: 250, image: "https://images.unsplash.com/photo-1626202158656-916cb030f368?w=800&q=80", isVeg: false }
        ]
    },
    {
        id: 6,
        name: "Curry House",
        rating: 4.4,
        time: "35-50 min",
        deliveryFee: 2.50,
        tags: ["Indian", "Curry"],
        image: "https://images.unsplash.com/photo-1585937421612-70a008356f36?w=800&q=80",
        promoted: false,
        menu: [
            { id: "ch-1", name: "Butter Chicken", description: "Rich creamy curry.", price: 400, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80", isVeg: false }
        ]
    },
];
