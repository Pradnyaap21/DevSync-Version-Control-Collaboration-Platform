### Project Description ###
DevSync is a full-stack MERN application inspired by GitHub that combines repository management with the simulation of core Git workflows. The application supports user authentication using JWT, repository and user management with MongoDB CRUD operations, and implements common Git commands such as `git init`, `git add`, `git commit`, `git push`, `git pull`, and `git revert`. The backend is built with Node.js and Express.js, while the frontend is developed using React, providing an interactive interface for learning and managing version control concepts.

### list and description of each command ###
1. node index.js init
This will initialize a new Git repository by creating a hidden folder named as ".hiddenGit" inside the current directory.
Further this folder will be used for storing staging files and commit history.

2. node index.js add "filename"
This will move new or modified files from the Working Directory to the Staging Area.
Staging folder get created into .hiddenGit folder and file get stored into staging folder.

3. node index.js commit "any message"
This will save the staged changes as a permanent snapshot in the Git repository.
Commits folder get created into .hiddenGit folder and snapshot files get stored into commits folder folder.

4. node index.js push
This command  uploads  local commits to a remote repository AWS.

5. node index.js pull
this command downloads the latest changes from a remote repository and merges them into your local repository.

6. node index.js revert
It will work like undo , and will undo current changes done into project.

### Features ###
- JWT-based user authentication (Signup, Login, Logout).
- Create, update, delete, and manage repositories.
- Public and private repository visibility.
- GitHub-inspired dashboard with repository search.
- User profile with contribution heatmap.
- Issue management for repositories.
- Simulation of core Git commands: git init, git add, git commit, git push, git pull, and git revert.
- RESTful backend APIs with MongoDB CRUD operations using Node.js, Express.js, and Mongoose.

### Tech Stack ###
- Frontend: React, Vite, React Router, Context API, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Authentication: JSON Web Token (JWT), bcrypt
- Version Control: Git, GitHub
- API Testing: Postman


### Usecases ###
- Register and authenticate users securely.
- Create and manage software repositories.
- Simulate common Git workflows (git init, git add, git commit, git push, git pull, and git revert).
- Browse and search repositories.
- Manage repository visibility (Public/Private).
- View user profiles and contribution activity.
- Create and manage repository issues.

### Screenshots ###
homepage.png
login.png
profile.png
signUp.png