# Task Tracker Application

## Technology Used
Python is used for the program. Used JSON for storage.

## Features Completed
- Add task. Tasks can be added with name and description
- View task list. Tasks on getting added/removed are automatically updated on screen for viewing.
- Mark task as completed. Tasks can be marked as completed and saved as such. Will load the tasks and their status on reload.
- Delete task. Tasks can be deleted.

## How to Run
Simply running main.py file will start the program. data_python.json should be in the same base directory. No dependancies other than base python.

## Challenges Faced
- UUID object could not be parse by json class. Converted it to string. 
- There was limited access to frontend modules which resulted in using terminal interface for user interaction which is inconvinient for the user.

## Improvements Planned
- Convert to SQLite storage as a more permanent storage solution. This would be more reliable and permanent than JSON storage.
- Use a flask solution with mongodb.