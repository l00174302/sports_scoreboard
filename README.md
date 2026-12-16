# Sports Scoreboard

## Project Description

The Sports Scoreboard project aims to develop react app that will display data from the EPL.sql file provided in resources

## Features

- Display teams.
- Show match information and results.
- Provide an easy-to-use scoreboard interface.


## Technologies Used

- React.js – Frontend application.
- Node.js – Backend runtime environment.
- MySQL – Database.
- XAMPP – Local Apache and MySQL server environment.

## Branching Strategy

This project will follow a **feature branching workflow**.

-Every branch must be associated with a GitHub Issue.
-Each major component or feature will be developed on a separate branch.
-The main branch will contain the stable version of the project.
-Team members should create feature branches from main.
-Before completing a feature, team members must pull the latest changes from main into their feature branch.
-Any merge conflicts or compatibility issues must be resolved and tested.
-Once a feature is complete, a Pull Request must be submitted to merge it into main.

Changes must be reviewed and approved before being merged into main.

### Branch Naming Convention

Branches should follow this naming format:

- `issue_number-issue_name/feature-name`

## Installation and Setup

Before running the project, ensure you have installed:

- Node.js npm.
- XAMPP.
- Git.

#Install Dependencies

Clone the repository and navigate to the project directory.
Install the required npm dependencies in the relevant project directories using: npm install

#Prepare Team Logos

Start XAMPP
Open the XAMPP Control Panel.
Start Apache.
Start MySQL.

#Start the REST API

Open a terminal.
Navigate to the eplrest API directory.
Run the following command:
npm start

#Start the React Application

Open a separate terminal.
Navigate to the epl20162017 directory.
Run the following command:
npm run dev

The React development server should now be running. Open the local URL provided in the terminal to access the application.

## Contributing

All team members are expected to follow the branching strategy and maintain clear, descriptive commit messages. Changes should be tested before being submitted for merging.


# sports_scoreboard

Branching 
This project will use feature branching,
Each major component will be added to a separate branch
When a feature is complete, pull from main fix any compatibility issues and push 
