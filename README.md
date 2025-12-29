<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>


# 🚗 NestJS CRUD - Car Dealership

Basic CRUD developed with NestJS for car and brand management in a dealership.

## 📋 Description

This project is a REST API built with NestJS that implements CRUD operations (Create, Read, Update, Delete) for vehicle and car brand management. It includes data validation, error handling, and a seed system for initial data.

## 🚀 Technologies

- **NestJS** v11.0.1 - Progressive Node.js framework
- **TypeScript** v5.7.3 - Typed superset of JavaScript
- **Class Validator** - DTO validation
- **Class Transformer** - Object transformation
- **UUID** - Unique identifier generation
- **Jest** - Testing framework

## 📁 Project Structure

```
src/
├── api/              # External API configuration
├── bases/            # Base classes and utilities
├── brands/           # Brands module
│   ├── dto/          # Data Transfer Objects
│   ├── entities/     # Data entities
│   ├── brands.controller.ts
│   ├── brands.service.ts
│   └── brands.module. ts
├── cars/             # Cars module
│   ├── dto/          # Data Transfer Objects
│   ├── entities/     # Data entities
│   ├── interfaces/   # TypeScript interfaces
│   ├── cars. controller.ts
│   ├── cars.service.ts
│   └── cars.module.ts
├── seed/             # Initial data module
│   ├── data/         # Seed data
│   ├── seed.controller.ts
│   ├── seed.service.ts
│   └── seed.module.ts
├── interfaces/       # Global interfaces
├── app. module.ts     # Root module
└── main.ts           # Entry point
```

## 🔧 Installation

### Clone the repository

```bash
git clone https://github.com/Andresflorezdev/Crud-Nest.git
cd Crud-Nest
```

### Install dependencies

```bash
npm install
# or
yarn install
```

## 🏃‍♂️ Running the App

### Development mode

```bash
npm run start:dev
```

### Production mode

```bash
npm run build
npm run start:prod
```

The application will be available at: `http://localhost:3000`

## 📚 API Endpoints

### Cars

- **GET** `/cars` - Get all cars
- **GET** `/cars/:id` - Get a car by ID
- **POST** `/cars` - Create a new car
- **PATCH** `/cars/:id` - Update a car
- **DELETE** `/cars/:id` - Delete a car

**Creation example:**
```json
{
  "brand": "Toyota",
  "model": "Corolla"
}
```

### Brands

- **GET** `/brands` - Get all brands
- **GET** `/brands/:id` - Get a brand by ID
- **POST** `/brands` - Create a new brand
- **PATCH** `/brands/:id` - Update a brand
- **DELETE** `/brands/:id` - Delete a brand

**Creation example:**
```json
{
  "name": "Toyota"
}
```

### Seed

- **GET** `/seed` - Populate the database with initial data

## ✅ Validations

The project implements automatic validations using class-validator:

- **Cars:**
  - `brand`: Required string
  - `model`: Required string
  - `id`: Valid UUID (for updates)

- **Brands:**
  - `name`: Required string, minimum 1 character

## 🧪 Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## 🎯 Features

- ✨ Automatic input data validation
- 🛡️ Error handling with descriptive messages
- 🔄 Seed system for initial data
- 📝 Typed DTOs with TypeScript
- 🎨 Code formatted with Prettier
- 🔍 Linting with ESLint
- ✅ Testing configuration with Jest

## 📝 Available Scripts

```bash
npm run build          # Build the project
npm run format         # Format code with Prettier
npm run start          # Start in normal mode
npm run start:dev      # Start in development mode
npm run start:debug    # Start in debug mode
npm run start:prod     # Start in production mode
npm run lint           # Run linter
npm run test           # Run tests
npm run test:watch     # Run tests in watch mode
npm run test:cov       # Run tests with coverage
```

## 👨‍💻 Development

This project uses:
- **Prettier** for code formatting
- **ESLint** for static code analysis
- **TypeScript** with strict configuration
- **ValidationPipe** globally for input validation

## 📦 Main Dependencies

```json
{
  "@nestjs/common": "^11.0.1",
  "@nestjs/core": "^11.0.1",
  "@nestjs/platform-express":  "^11.0.1",
  "class-validator": "^0.14.2",
  "class-transformer": "^0.5.1",
  "uuid": "^13.0.0"
}
```

⭐ If this project was helpful, don't forget to give it a star! 
