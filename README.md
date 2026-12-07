# EduCore Assistant – AI-Powered Student Management Platform

An AI-powered Student Management Platform built using **Java, Spring Boot, React, and MySQL**, designed to simplify academic administration and provide intelligent access to student information through natural-language queries.

## 🚀 Key Features

- **Role-Based Access Control:** Separate access and functionality for Admin, Teacher, and Student roles.
- **Student Management:** Manage student profiles, class assignments, and academic information.
- **Attendance Management:** Record, track, and retrieve student attendance.
- **Examination & Marks Management:** Manage examination schedules, subjects, and student performance records.
- **AI-Powered Academic Assistant:** Integrated Google Gemini using Spring AI and backend tool calling to answer natural-language queries about academic records.
- **JWT Authentication:** Secure authentication and authorization using JSON Web Tokens.
- **Password Management:** Forgot-password functionality with email OTP verification and temporary password workflows.
- **Audit Logging:** Maintain records of important application activities.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Frontend | React, JavaScript |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| AI Integration | Spring AI, Google Gemini |
| Security | Spring Security, JWT |
| Build Tool | Maven |
| Development Tools | IntelliJ IDEA, MySQL Workbench, Git |

## 🏗️ Application Architecture

The application follows a **modular monolithic architecture**, with the React frontend communicating with the Spring Boot backend through REST APIs.

```text
                React Frontend
                      |
                      | REST APIs
                      |
              Spring Boot Backend
                      |
        +-------------+-------------+
        |             |             |
   Authentication  Academic      AI Assistant
      Module        Modules       (Spring AI)
        |             |             |
        +-------------+-------------+
                      |
                  MySQL DB
                      |
              Academic Records

AI Assistant → Google Gemini
AI Assistant → Backend Tool Calling
Backend Tools → Academic Services → MySQL
```

The AI assistant does not directly access the database. It interprets user queries and invokes predefined backend tools, which retrieve the relevant information through application services.

## 🤖 AI Assistant Capabilities

The AI assistant allows authorized users to retrieve academic information using natural-language questions.

Example queries:

- Find a student by name or admission number.
- Show students belonging to a particular class.
- Find students whose attendance is below 75%.
- Retrieve a student's attendance information.
- Search student examination marks.
- Find teacher information.
- Retrieve class-related academic records.

*Available queries depend on the backend tools and permissions implemented in the application.*

## 🗄️ Database Modules

The application uses MySQL with Spring Data JPA and Hibernate for relational data management.

Core entities include:

- **User:** Authentication, roles, and account information.
- **Student:** Student profiles and admission details.
- **Teacher:** Teacher profiles and department information.
- **ClassSection:** Class and section management.
- **Attendance:** Daily student attendance records.
- **Exam:** Examination and subject details.
- **Mark:** Student examination performance.

## ⚙️ Getting Started

### Prerequisites

Install the following before running the application:

- Java 22
- Maven
- Node.js and npm
- MySQL Server
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd Backend
```

Configure your MySQL database and application credentials in the backend configuration.

Set the required environment variables for:

- Database URL
- Database username and password
- JWT secret
- Gemini API key
- Email SMTP credentials (if using email functionality)

Do not commit API keys, passwords, or other secrets to GitHub.

### 3. Run the Backend

Using Maven:

```bash
mvn spring-boot:run
```

Or, on Windows, using the Maven Wrapper:

```bash
.\mvnw.cmd spring-boot:run
```

### 4. Run the Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal.

## 🧪 Testing

The backend includes Spring Boot testing support and JUnit-based tests.

Run the tests using:

```bash
mvn test
```

## 🔐 Security Considerations

- JWT-based authentication and authorization.
- Role-based access control.
- Password hashing.
- OTP-based password recovery.
- Environment-based configuration for sensitive credentials.

## 🎯 Project Objective

The goal of this project is to combine traditional student management functionality with Generative AI, making academic information easier to access while demonstrating practical backend development, REST API design, relational database management, authentication, and AI integration.

## 👨‍💻 Author

**Ayush Shrivastava**

Java Backend Developer | Spring Boot | REST APIs | MySQL | Generative AI | React.Js 

