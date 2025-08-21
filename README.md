# Tauken AI React Project

## Table of Contents
- [Introduction](#introduction)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Available Scripts](#available-scripts)
- [Technologies Used](#technologies-used)
- [Folder Structure](#folder-structure)
- [Contributing](#contributing)
- [License](#license)

## Introduction
This is a React-based web application that follows a modular and scalable architecture. It includes various components, API integrations, and localization support to enhance user experience.

## Project Structure
The project is structured to ensure maintainability and scalability. It consists of:
- **Components**: Reusable UI components.
- **Pages**: High-level pages of the application.
- **APIs**: API integration files.
- **Hooks**: Custom hooks for state management.
- **Layouts**: Common layout components like Navbar and Footer.
- **i18n**: Localization files for multi-language support.
- **Styles**: Global and component-specific styling.

## Installation
To set up the project, follow these steps:

1. Clone the repository:
   ```sh
   git clone <repository-url>
   ```

2. Navigate into the project directory:
   ```sh
   cd <project-directory>
   ```

3. Install dependencies:
   ```sh
   npm install
   ```

## Running the Project
To start the development server, run:
```sh
npm run start
```
This will start the project on `http://localhost:3000/` by default.

## Available Scripts
In the project directory, you can run:

- **`npm run start`**: Starts the development server.
- **`npm run build`**: Builds the project for production.
- **`npm run test`**: Runs the test suite.
- **`npm run eject`**: Ejects the app from `create-react-app` (not recommended).

## Technologies Used
- **React.js**: Frontend framework.
- **React Router**: For navigation and routing.
- **i18next**: For internationalization support.
- **CSS Modules** / SCSS: For styling.

## Folder Structure
```
📂 src
├── 📄 App.js
├── 📂 common/
├── 📂 components/
│  ├── 📂 BrowseLibrary/
│  ├── 📂 LibraryDetail/
│  ├── 📂 SafetyManagement/
│  ├── 📂 about/
│  ├── 📂 animation/
│  ├── 📂 api/
│  ├── 📂 blog/
│  ├── 📂 career/
│  ├── 📂 cases/
│  ├── 📂 certificates/
│  ├── 📂 contact_us/
│  ├── 📂 footer/
│  ├── 📂 home/
│  ├── 📂 hooks/
│  ├── 📂 language/
│  ├── 📂 library/
│  ├── 📂 not_found/
│  ├── 📂 our_team/
│  ├── 📂 products_from_vendors/
│  ├── 📂 research/
│  ├── 📂 services/
│  ├── 📂 solution-detail/
│  ├── 📂 solutiondropdown/
│  ├── 📂 ui/
├── 📂 i18n/
│  ├── 📄 i18n.js
│  └── 📂 locales/
├── 📂 layouts/
├── 📂 pages/
│  ├── 📂 About/
│  ├── 📂 Blog/
│  ├── 📂 BrowseLibrary/
│  ├── 📂 Career/
│  ├── 📂 Contact/
│  ├── 📂 DistributorsCertificates/
│  ├── 📂 Home/
│  ├── 📂 Library/
│  ├── 📂 LibraryDetail/
│  ├── 📂 OurCases/
│  ├── 📂 OurTeam/
│  ├── 📂 ProductsFromVendors/
│  ├── 📂 Research&Development/
│  ├── 📂 SafetyManagement/
│  ├── 📂 Services/
│  ├── 📂 SolutionDetail/
├── 📂 styles/
```


