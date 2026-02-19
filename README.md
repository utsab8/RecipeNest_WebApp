# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## SELECTED WEB TECHNOLOGIES

### HTML
HTML is the foundational building block for RecipeNest’s web pages, providing the essential structure and content layout. Each webpage within RecipeNest uses HTML to define elements such as headers, navigation menus, text content, links, and images. Semantic tags including `<header>`, `<footer>`, `<section>`, and `<article>` are used to organise content meaningfully, improving accessibility and search engine optimisation. HTML forms using `<input>`, `<select>`, and `<textarea>` enable users to register, log in, and create or manage recipes. This structured layout ensures content is organised logically and hierarchically, making the platform user-friendly and adaptable for further styling and interactivity through CSS and JavaScript.

### CSS
CSS (Cascading Style Sheets) is used to style the RecipeNest platform and present HTML content in an attractive and organised manner. CSS controls visual elements such as colours, typography, spacing, and layout to maintain a consistent brand identity. Its responsive design capabilities ensure RecipeNest delivers a consistent experience across mobile, tablet, and desktop devices.

### JavaScript
JavaScript is used to create dynamic and interactive user experiences within RecipeNest. It handles user interactions, form validation, and real-time content updates by manipulating the DOM. Asynchronous operations using the Fetch API allow data to load without page refreshes, improving usability.

### React
React, a JavaScript library, is used to build fast and interactive user interfaces for RecipeNest. Its component-based architecture supports reusable UI components such as recipe cards and chef profiles, enabling efficient rendering and a responsive, real-time user experience.

## SYSTEM DESIGN DIAGRAMS (PlantUML)

## ARCHITECTURE DIAGRAM (Stack)

```plantuml
@startuml
node "Frontend (React + Vite)" {
  [Public Pages]
  [User Dashboard]
  [Admin Dashboard]
}

node "Backend (.NET Core API)" {
  [Auth Controller]
  [Recipe Controller]
  [Admin Controller] : (Authorize: Admin)
}

database "SQL Database" {
  [Users Table]
  [Recipes Table]
}

[Public Pages] --> [Recipe Controller] : GET Recipes
[User Dashboard] --> [Recipe Controller] : CRUD Own Recipes
[Admin Dashboard] --> [Admin Controller] : Manage Users/Content

[Auth Controller] ..> [Users Table]
[Recipe Controller] ..> [Recipes Table]
[Admin Controller] ..> [Users Table]
@enduml
```

### Use Case Diagram
```plantuml
@startuml
left to right direction
actor "Food Lover / Viewer" as Viewer
actor "Chef" as Chef
actor "Admin" as Admin

rectangle RecipeNest {
  usecase "Register / Login" as UC1
  usecase "Manage Profile" as UC2
  usecase "View Recipes" as UC3
  usecase "Search / Filter Recipes" as UC4
  usecase "View Chef Profiles" as UC5
  usecase "Add Recipe" as UC6
  usecase "Edit Recipe" as UC7
  usecase "Delete Recipe" as UC8
  usecase "Manage Users" as UC9
  usecase "Moderate Content" as UC10
  usecase "System Settings" as UC11
}

Viewer --> UC3
Viewer --> UC4
Viewer --> UC5
Viewer --> UC1

Chef --> UC1
Chef --> UC2
Chef --> UC6
Chef --> UC7
Chef --> UC8
Chef --> UC3 : (View Own)

Admin --> UC1
Admin --> UC9
Admin --> UC10
Admin --> UC11
@enduml
```

### Activity Diagram: Food Lover / Viewer
```plantuml
@startuml
start
:Open RecipeNest Website;
:View Home Page;
if (Search for Recipe?) then (yes)
  :Enter Keywords / Select Category;
  :View Filtered Recipe List;
else (no)
  :Browse Featured Recipes;
endif
:Select a Recipe;
:View Recipe Details (Ingredients, Instructions);
stop
@enduml
```

### Activity Diagram: Chef
```plantuml
@startuml
start
:Open RecipeNest Website;
if (Registered?) then (no)
  :Go to Register Page;
  :Fill Registration Form;
  :Submit Registration;
else (yes)
  :Go to Login Page;
  :Enter Credentials;
  :Login;
endif
:Access Dashboard;
fork
  :Manage Profile;
  :Update Bio / Details;
fork again
  :Manage Recipes;
  if (Action?) then (Add)
    :Click "Add New Recipe";
    :Fill Recipe Form;
    :Save Recipe;
  elseif (Edit)
    :Select Existing Recipe;
    :Click "Edit";
    :Update Details;
    :Save Changes;
  else (Delete)
    :Select Existing Recipe;
    :Click "Delete";
    :Confirm Deletion;
  endif
end fork
stop
@enduml
```

### Activity Diagram: Chef/Viewer Interaction
```plantuml
@startuml
|Viewer|
start
:Browse Chefs List;
:Select a Chef;
|System|
:Retrieve Chef Profile Data;
:Display Chef Profile Page;
|Viewer|
:View Chef's Bio, Experience, Social Links;
:Scroll to Chef's Recipe Portfolio;
|System|
:Retrieve Recipes by Chef ID;
:Display Recipe Cards;
|Viewer|
:Click on a Recipe Card;
|System|
:Open Recipe Details Modal/Page;
|Viewer|
:Read Recipe and View Ingredients;
stop
@enduml
```

### Activity Diagram: Admin
```plantuml
@startuml
start
:Login as Admin;
:Access Admin Dashboard;
fork
  :Manage Users;
  if (Action?) then (View)
    :View All Users;
  elseif (Ban)
    :Select User;
    :Ban User;
  endif
fork again
  :Moderate Content;
  :View New Recipes;
  if (Approve?) then (Yes)
    :Approve Recipe;
  else (No)
    :Reject/Delete Recipe;
  endif
fork again
  :System Settings;
  :Update Categories;
end fork
stop
@enduml
```
