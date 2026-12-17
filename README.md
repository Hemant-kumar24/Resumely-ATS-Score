# Resumely – AI-Powered ATS Resume Analyzer

An AI-powered resume analyzer that helps job seekers evaluate their resumes, understand ATS compatibility, identify missing keywords, and improve their chances of getting shortlisted.

## Overview

**Resumely** is a full-stack web application that analyzes resumes using Google's Gemini AI. Users can upload their resumes or paste resume text, provide an optional job description, and receive an AI-generated ATS assessment.

The application evaluates resume content and provides an overall score, section-wise feedback, strengths, improvement suggestions, and matched or missing keywords.

## Key Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **Resume Upload:** Upload resumes in PDF, DOCX, and TXT formats.
- **Text Extraction:** Extract resume content using PDF-Parse and Mammoth.
- **AI-Powered ATS Scoring:** Generate an ATS-oriented score from 0 to 100 using Google Gemini.
- **Job Description Matching:** Compare resume content against a target job description.
- **Keyword Analysis:** Identify matched and missing job-related keywords.
- **Detailed Feedback:** Get resume strengths, improvement suggestions, and section-wise evaluation.
- **Analysis Storage:** Store user-specific analysis records in MongoDB.
- **Cloud Storage:** Optional resume storage using Cloudinary.
- **Interactive Dashboard:** View scores, feedback, and keyword analysis.
- **Report Export:** Copy analysis summaries and print or save reports as PDF.
- **Security:** Protected routes, request rate limiting, security headers, and input validation.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| State Management | Redux Toolkit, React Redux |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini API |
| Authentication | JWT, bcryptjs |
| File Upload | Multer |
| Resume Parsing | PDF-Parse, Mammoth |
| Cloud Storage | Cloudinary |
| Security | Helmet, CORS, Express Rate Limit |
| Build Tool | esbuild |
| Version Control | Git, GitHub |

## System Architecture

```text
             USER
               |
               v
       REACT FRONTEND
               |
       Resume + Job Description
               |
               v
       EXPRESS REST API
               |
       Authentication (JWT)
               |
               v
       RESUME PROCESSING
               |
       PDF-Parse / Mammoth
               |
               v
        GOOGLE GEMINI AI
               |
       ATS Evaluation
               |
       +-------+--------+
       |                |
       v                v
    MONGODB          CLOUDINARY
       |                |
       +-------+--------+
               |
               v
       ANALYSIS RESPONSE
               |
               v
       REACT RESULTS DASHBOARD
```

## How It Works

1. **Authentication:** Users register or log in to access their workspace.
2. **Resume Input:** Users upload a PDF, DOCX, or TXT resume, or paste their resume text.
3. **Job Description:** Users can optionally provide a target job description for personalized keyword matching.
4. **Backend Processing:** The Express server receives the request and extracts text from uploaded documents.
5. **AI Analysis:** Extracted resume content and the job description are sent to Google Gemini.
6. **ATS Evaluation:** Gemini evaluates the resume and generates structured feedback.
7. **Database Storage:** Analysis results and relevant resume metadata are stored in MongoDB. Uploaded files can optionally be stored in Cloudinary.
8. **Results:** The frontend displays the ATS score, strengths, improvements, section-wise evaluation, and keyword analysis.

## ATS Evaluation Parameters

Resumely evaluates resumes using the following weighted categories:

| Evaluation Category | Weight |
|---|---:|
| Contact & Header Completeness | 10% |
| Experience Evidence | 35% |
| Skills & Keyword Evidence | 30% |
| ATS-Friendly Formatting | 15% |
| Job Description Alignment | 10% |

When no job description is provided, the job alignment category is evaluated neutrally.

The final assessment includes:

- Overall ATS score
- Resume verdict and summary
- Strengths
- Recommended improvements
- Matched keywords
- Missing keywords
- Section-wise scores and feedback

**Note:** The generated score is an AI-based assessment and does not represent an official score from any specific Applicant Tracking System.

## Project Structure

```text
Resumely-ATS-Score/
│
├── backEnd/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── frontEnd/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── services/
│   │   ├── store/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── styles.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or later recommended)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Google Gemini API Key
- Cloudinary account (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/Hemant-kumar24/Resumely-ATS-Score.git

cd Resumely-ATS-Score
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backEnd
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backEnd` directory using `.env.example` as a reference.

Configure the environment variables:

```env
PORT=8080

MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DATABASE=resumely

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d

CLIENT_ORIGIN=http://localhost:3000,http://127.0.0.1:3000

NODE_ENV=development

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Important:** The frontend's current local API configuration expects the backend on port `8080`. Keep the backend port consistent with that configuration.

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontEnd
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

## API Endpoints

The backend provides REST APIs for authentication and resume analysis.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Resume Analysis APIs

These endpoints require a valid JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Analyze a resume |
| GET | `/api/analyses` | Retrieve user analysis records |
| GET | `/api/analyses/:id` | Retrieve a specific analysis |

### Example Request

**POST** `/api/analyze`

Headers:

```text
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data
```

Request fields:

```text
resume: resume.pdf
text: Optional pasted resume text
jobDescription: Target job description
```

The API returns a structured analysis containing the ATS score, verdict, summary, strengths, improvements, keywords, and section-wise evaluation.

## Security and Validation

- Passwords are hashed using bcrypt.
- JWT tokens protect authenticated endpoints.
- Helmet provides HTTP security headers.
- Express Rate Limit helps prevent excessive API requests.
- CORS restricts access to configured frontend origins.
- Multer enforces file upload size and type restrictions.
- Resume content and AI-generated results are validated before processing and storage.

## Future Improvements

- Resume editing and AI-powered rewriting suggestions.
- Multiple resume comparison.
- Downloadable professional PDF reports.
- Advanced job description matching.
- Resume version management.
- More detailed ATS formatting checks.
- Job-specific resume optimization.
- Support for additional document formats.

## Author

**Hemant Kumar**

B.Tech Computer Science and Engineering

GitHub: [Hemant-kumar24](https://github.com/Hemant-kumar24)

Project Repository: [Resumely-ATS-Score](https://github.com/Hemant-kumar24/Resumely-ATS-Score)

---

**Resumely – Build a stronger resume. Improve your career opportunities.**