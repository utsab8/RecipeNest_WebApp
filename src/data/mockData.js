// Mock data for chefs and recipes
export const mockChefs = [
  {
    id: 1,
    name: "Chef Maria Rodriguez",
    specialty: "Italian & Mediterranean Cuisine",
    bio: "Passionate about bringing authentic Italian flavors to every dish. With 15 years of experience in Michelin-starred restaurants.",
    experience: "15 years",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefmaria",
      facebook: "https://facebook.com/chefmaria",
      twitter: "https://twitter.com/chefmaria",
      email: "maria@recipenest.com"
    },
    description: "Award-winning chef specializing in rustic Italian cuisine with a modern twist."
  },
  {
    id: 2,
    name: "Chef James Chen",
    specialty: "Asian Fusion & Sushi",
    bio: "Master sushi chef combining traditional Japanese techniques with contemporary flavors. Trained in Tokyo for 8 years.",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefjames",
      facebook: "https://facebook.com/chefjames",
      twitter: "https://twitter.com/chefjames",
      email: "james@recipenest.com"
    },
    description: "Innovative chef blending Eastern and Western culinary traditions."
  },
  {
    id: 3,
    name: "Chef Sophie Laurent",
    specialty: "French Pastry & Desserts",
    bio: "Classically trained pastry chef from Paris. Creating exquisite desserts that are both beautiful and delicious.",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefsophie",
      facebook: "https://facebook.com/chefsophie",
      twitter: "https://twitter.com/chefsophie",
      email: "sophie@recipenest.com"
    },
    description: "Parisian pastry chef known for elegant and refined desserts."
  },
  {
    id: 4,
    name: "Chef Marcus Johnson",
    specialty: "BBQ & Southern Comfort Food",
    bio: "Southern soul food expert bringing family recipes to life. Specializing in slow-cooked BBQ and comfort classics.",
    experience: "18 years",
    image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefmarcus",
      facebook: "https://facebook.com/chefmarcus",
      twitter: "https://twitter.com/chefmarcus",
      email: "marcus@recipenest.com"
    },
    description: "BBQ master and guardian of Southern culinary traditions."
  },
  {
    id: 5,
    name: "Chef Priya Sharma",
    specialty: "Indian & Vegetarian Cuisine",
    bio: "Expert in authentic Indian spices and vegetarian cooking. Creating healthy, flavorful dishes inspired by regional Indian cuisine.",
    experience: "14 years",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefpriya",
      facebook: "https://facebook.com/chefpriya",
      twitter: "https://twitter.com/chefpriya",
      email: "priya@recipenest.com"
    },
    description: "Vegetarian cuisine specialist with expertise in Indian flavors."
  },
  {
    id: 6,
    name: "Chef Antonio Rossi",
    specialty: "Pizza & Bread Making",
    bio: "Third-generation pizza maker from Naples. Dedicated to preserving traditional pizza-making techniques.",
    experience: "20 years",
    image: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?w=400&h=400&fit=crop",
    social: {
      instagram: "https://instagram.com/chefantonio",
      facebook: "https://facebook.com/chefantonio",
      twitter: "https://twitter.com/chefantonio",
      email: "antonio@recipenest.com"
    },
    description: "Master pizza maker preserving Neapolitan traditions."
  }
];

export const mockRecipes = [
  {
    id: 1,
    chefId: 1,
    title: "Classic Margherita Pizza",
    description: "Authentic Neapolitan-style pizza with fresh mozzarella, basil, and San Marzano tomatoes.",
    category: "Main Course",
    difficulty: "Medium",
    prepTime: "30 min",
    cookTime: "15 min",
    servings: 4,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop",
    ingredients: [
      "500g pizza dough",
      "200g San Marzano tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "Extra virgin olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Preheat oven to 250°C (480°F) with pizza stone inside",
      "Roll out pizza dough to desired thickness",
      "Spread crushed tomatoes evenly over dough",
      "Add torn mozzarella pieces",
      "Drizzle with olive oil and season with salt",
      "Bake for 12-15 minutes until crust is golden",
      "Top with fresh basil leaves before serving"
    ],
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    chefId: 2,
    title: "Spicy Tuna Roll",
    description: "Fresh tuna mixed with spicy mayo, wrapped in sushi rice and nori.",
    category: "Appetizer",
    difficulty: "Hard",
    prepTime: "45 min",
    cookTime: "0 min",
    servings: 2,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop",
    ingredients: [
      "200g fresh sushi-grade tuna",
      "2 cups sushi rice",
      "4 nori sheets",
      "2 tbsp spicy mayo",
      "1 cucumber, julienned",
      "Sesame seeds",
      "Soy sauce for serving"
    ],
    instructions: [
      "Cook sushi rice according to package instructions",
      "Dice tuna and mix with spicy mayo",
      "Place nori on bamboo mat",
      "Spread rice evenly on nori",
      "Add tuna mixture and cucumber in center",
      "Roll tightly using bamboo mat",
      "Slice into 8 pieces and garnish with sesame seeds"
    ],
    createdAt: "2024-01-20"
  },
  {
    id: 3,
    chefId: 3,
    title: "Chocolate Lava Cake",
    description: "Decadent chocolate cake with a molten center, served warm with vanilla ice cream.",
    category: "Dessert",
    difficulty: "Medium",
    prepTime: "20 min",
    cookTime: "12 min",
    servings: 4,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
    ingredients: [
      "200g dark chocolate",
      "100g butter",
      "2 eggs + 2 egg yolks",
      "50g sugar",
      "30g flour",
      "Butter and cocoa for ramekins",
      "Vanilla ice cream for serving"
    ],
    instructions: [
      "Preheat oven to 200°C (400°F)",
      "Melt chocolate and butter together",
      "Whisk eggs, yolks, and sugar until thick",
      "Fold in melted chocolate mixture",
      "Gently fold in flour",
      "Pour into buttered ramekins",
      "Bake for 12 minutes until edges are set",
      "Serve immediately with ice cream"
    ],
    createdAt: "2024-01-18"
  },
  {
    id: 4,
    chefId: 4,
    title: "Slow-Cooked BBQ Ribs",
    description: "Fall-off-the-bone tender ribs with homemade BBQ sauce.",
    category: "Main Course",
    difficulty: "Easy",
    prepTime: "15 min",
    cookTime: "4 hours",
    servings: 6,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    ingredients: [
      "2 racks pork ribs",
      "2 cups BBQ sauce",
      "2 tbsp brown sugar",
      "1 tbsp paprika",
      "1 tsp garlic powder",
      "Salt and pepper",
      "Apple cider vinegar"
    ],
    instructions: [
      "Remove membrane from ribs",
      "Mix dry rub ingredients and coat ribs",
      "Wrap ribs in foil and refrigerate for 2 hours",
      "Preheat oven to 150°C (300°F)",
      "Bake wrapped ribs for 3 hours",
      "Unwrap and brush with BBQ sauce",
      "Bake uncovered for 1 hour, basting every 20 minutes"
    ],
    createdAt: "2024-01-22"
  },
  {
    id: 5,
    chefId: 5,
    title: "Paneer Tikka Masala",
    description: "Creamy tomato-based curry with marinated paneer cubes.",
    category: "Main Course",
    difficulty: "Medium",
    prepTime: "30 min",
    cookTime: "25 min",
    servings: 4,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=400&fit=crop",
    ingredients: [
      "400g paneer, cubed",
      "1 cup yogurt",
      "2 onions, diced",
      "3 tomatoes, pureed",
      "1 cup cream",
      "Garam masala, turmeric, cumin",
      "Fresh coriander",
      "Ginger-garlic paste"
    ],
    instructions: [
      "Marinate paneer in yogurt and spices for 30 minutes",
      "Grill or pan-fry paneer until golden",
      "Sauté onions until golden brown",
      "Add ginger-garlic paste and cook",
      "Add tomato puree and spices, cook until oil separates",
      "Add cream and simmer for 10 minutes",
      "Add grilled paneer and garnish with coriander"
    ],
    createdAt: "2024-01-25"
  },
  {
    id: 6,
    chefId: 1,
    title: "Homemade Pasta Carbonara",
    description: "Classic Roman pasta with eggs, pecorino cheese, and guanciale.",
    category: "Main Course",
    difficulty: "Medium",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop",
    ingredients: [
      "400g spaghetti",
      "200g guanciale or pancetta",
      "4 egg yolks",
      "100g pecorino romano",
      "Black pepper",
      "Salt"
    ],
    instructions: [
      "Cook pasta in salted boiling water",
      "Dice and crisp guanciale in a pan",
      "Mix egg yolks with grated pecorino",
      "Reserve pasta water and drain pasta",
      "Toss hot pasta with guanciale",
      "Remove from heat and add egg mixture",
      "Add pasta water to create creamy sauce",
      "Season with black pepper and serve"
    ],
    createdAt: "2024-01-28"
  }
];

// Get recipes by chef ID
export const getRecipesByChef = (chefId) => {
  return mockRecipes.filter(recipe => recipe.chefId === chefId);
};

// Get chef by ID
export const getChefById = (chefId) => {
  return mockChefs.find(chef => chef.id === chefId);
};

// Get recipe by ID
export const getRecipeById = (recipeId) => {
  return mockRecipes.find(recipe => recipe.id === recipeId);
};
