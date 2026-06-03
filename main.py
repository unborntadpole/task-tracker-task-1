import json
import uuid


class Task:

    def __init__(self, name, description, id):
        self.name = name
        self.description = description
        self.id = id
        self.status = False

    def change_status(self):
        self.status = not self.status

    def get_details(self):
        return {
            "name": self.name,
            "description": self.description,
            "status": self.status,
            "id": self.id
        }
    
    def get_id(self):
        return self.id


class Task_Tracker:

    def __init__(self):
        self.tasks = []
        self.ids = []
        self.count = 0
        pass

    def add_task(self, task):
        self.tasks.append(task)
        self.ids.append(task.get_id())
        self.count += 1

    def remove_task_by_id(self, task_id):
        index = self.ids.index(task_id)
        self.ids.pop(index)
        self.tasks.pop(index)
        self.count -= 1

    def remove_task_by_index(self, index):
        self.ids.pop(index)
        self.tasks.pop(index)
        self.count -= 1

    def remove_all_tasks(self):
        del self.ids
        del self.tasks
        del self.count
        self.ids = []
        self.tasks = []
        self.count = 0

    def change_task_status_by_index(self, index):
        self.tasks[index].change_status()

    def change_task_status_by_id(self, id):
        index = self.ids.index(id)
        self.tasks[index].change_status()

    def get_number_of_tasks(self):
        return self.count
    
    def save_state(self):
        tasks = []
        for task in self.tasks:
            task = task.get_details()
            tasks.append(task)
        with open("data_python.json", "w") as f:
            json.dump(tasks, f)

    def load_state(self):
        tasks = []
        try:
            with open("data_python.json", "r") as f:
                tasks = json.load(f)
        except:
            print("couldnt load previous data..")
            return
        for task in tasks:
            task = Task(name=task["name"], description=task["description"], id=task["id"])
            self.add_task(task)

    def print_tasks(self):
        for i, task in enumerate(self.tasks):
            task = task.get_details()
            status = "Completed" if task['status'] else "Pending"
            print("\nTask Number:", i+1, "\tStatus:", status,"\nName:", task["name"], "\nDescription:",task["description"])
        
    def exit(self):
        for task in self.tasks:
            del task


def main():
    print("starting tracker..")
    task_tracker = Task_Tracker()
    print("loading previous data..")
    task_tracker.load_state()
    while True:
        if task_tracker.get_number_of_tasks() == 0:
            print("\nno tasks currently ;/")
        else:
            print("\nTasks List:")
            task_tracker.print_tasks()
        inp = input("\nEnter task number to modify the task, 0 to exit, 'new' to create a new task, 'clear' to remove all tasks.\nEnter your choice: ")
        
        if inp[0] == "0":
            print("saving current state..")
            task_tracker.save_state()
            task_tracker.exit()
            del task_tracker
            print("Task Tracker has stopped.")
            break

        elif inp.isdigit() and int(inp) <= task_tracker.get_number_of_tasks():
            print("What do you want to do with task?")
            inp2 = input("Enter 1 to check/uncheck and 2 to remove: ")
            if inp2[0] == "1":
                task_tracker.change_task_status_by_index((int(inp)-1))
                print('done')
            elif inp2[0] == "2":
                task_tracker.remove_task_by_index((int(inp)-1))
            else:
                print("error in input, try again")
                continue

        elif inp.lower() == 'new':
            print("creating a task..")
            name = input("enter name: ")
            description = input("enter description: ")
            id = str(uuid.uuid4())
            task = Task(name=name, description=description, id=id)
            task_tracker.add_task(task=task)
            print("created and added the task")

        elif inp.lower() == 'clear':
            print("removing all tasks..")
            task_tracker.remove_all_tasks()
            print("done")

        else:
            print("invalid input, please try again")
            continue


if __name__ == "__main__":
    main()


# task_tracker = Task_Tracker()
# task_tracker.load_state()
# task1 = Task(name="Hello", description="hey hey", id="12ko3n21")
# task2 = Task(name="Hello there", description="hey ho", id="12k32kf3n21")

# task_tracker.add_task(task1)
# task_tracker.add_task(task2)

# task_tracker.print_tasks()

# task_tracker.save_state()

