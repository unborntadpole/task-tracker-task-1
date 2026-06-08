# Task Tracker Application

## Technology Used
HTML CSS and Javascript used. Used local storage for storage in the browser.

## Features Completed
- Add task. Tasks can be added with name and description
- View task list. Tasks on getting added/removed are automatically updated on screen for viewing.
- Mark task as completed. Tasks can be marked as completed and saved as such. Will load the tasks and their status on reload.
- Delete task. Tasks can be deleted.

## How to Run
Simply running a server on the index.html file will make the project availabe. style.css and script.js should be in the same base directory.
We can use live server for this purpose or python uvicorn will also work.

## Challenges Faced
- Started with browser storage but realised very soon that the data is lost on refresh.
- Manually inserting child components into a div object made it difficult to pass dynamic values to button input for delete tasks function. Had to switch to string to hmtl parsing. 
There was limited access to React modules which resulted in using html and javascript for inserting document objects which is problematic for big applications.

## Improvements Planned
- Convert to json storage as an initial storage solution. This would be more reliable and permanent than local storage.
- Use a database solution with python, fastapi and mongodb.