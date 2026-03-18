# Hospital Appointment Workflow System

A comprehensive system for managing hospital appointments and workflows with a Python backend and React frontend.

## Project Structure

```
Hospital Appointment Workflow System/
├── backend/                    # Python Flask/FastAPI backend
│   ├── main.py                # Application entry point
│   ├── requirements.txt        # Python dependencies
│   ├── database/              # Database layer
│   │   └── db.py
│   ├── engine/                # Workflow rule engine
│   │   └── rule_engine.py
│   ├── models/                # Data models
│   │   ├── execution.py
│   │   ├── rule.py
│   │   ├── step.py
│   │   ├── user.py
│   │   └── main.py
│   └── routes/                # API endpoints
│       ├── auth_routes.py
│       ├── execution_routes.py
│       ├── rule_routes.py
│       ├── step_routes.py
│       └── workflow_routes.py
└── frontend/                  # React frontend application
    ├── package.json
    ├── src/
    │   ├── App.js            # Main app component
    │   ├── api.js            # API client
    │   ├── services/         # Service layer
    │   │   └── api.js
    │   └── components/       # React components
    │       ├── ExecutionForm.js
    │       ├── ExecutionLogs.js
    │       └── Login.js
    └── public/               # Static assets
```

## Features

- **User Authentication** - Secure login system
- **Workflow Management** - Create and manage appointment workflows
- **Rule Engine** - Execute workflow rules and steps
- **Appointment Execution** - Track and execute appointment workflows
- **Logging & Tracking** - Monitor execution history and logs

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the application:
   ```bash
   python main.py
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## API Endpoints

- **Authentication** - `auth_routes.py` - User login and authentication
- **Workflows** - `workflow_routes.py` - Manage workflows
- **Executions** - `execution_routes.py` - Track execution instances
- **Rules** - `rule_routes.py` - Define workflow rules
- **Steps** - `step_routes.py` - Define workflow steps

## Technology Stack

- **Backend**: Python
- **Frontend**: React.js
- **Database**: (See `database/db.py` for configuration)
- **API**: RESTful endpoints

## Development

For more details on frontend development, see [frontend/README.md](frontend/README.md).

## License

[Add your license information here]
