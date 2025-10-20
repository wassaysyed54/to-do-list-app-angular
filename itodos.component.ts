import { Component, ViewChild, ElementRef, Renderer2, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-itodos',
  templateUrl: './itodos.component.html',
  styleUrls: ['./itodos.component.scss'],
})
export class ItodosComponent implements OnInit {
  @ViewChild('menuArray') menuArray: any;
  @ViewChild('menuButton') menuButton: ElementRef;
  selectedTab: string = 'ACTIVE';
  newTodoText: string = '';
  statusOptions = [
    { label: 'In Progress', value: 'In Progress' },
    { label: 'In Hold', value: 'In Hold' },
    { label: 'No More Required', value: 'No More Required' },
    { label: 'Completed', value: 'Completed' }
  ];
  updateParentIndex: number;
  updateChildIndex: number;
  isUpdate: boolean = false;
  todos: any = [

    {
      "start_date": "02/02/2024",
      "end_date": "02/02/2024",
      "status": 'In Progress',
      "task": "Front-end UI Design"
    },
    {
      "start_date": "02/02/2024",
      "end_date": "02/02/2024",
      "status": "Completed",
      "task": "Backend Integration"
    },
    {
      "start_date": "02/02/2024",
      "end_date": "02/02/2024",
      "status": "No More Required",
      "task": "Feature X Development"
    },
    {
      "start_date": "02/02/2024",
      "end_date": "02/02/2024",
      "status": "In Hold",
      "task": "Bug Fixing"
    },
    {
      "start_date": "02/01/2024",
      "end_date": "02/02/2024",
      "status": 'In Progress',
      "task": "Front-end UI Design"
    },
    {
      "start_date": "02/01/2024",
      "end_date": "02/02/2024",
      "status": 'Completed',
      "task": "Backend Integration"
    },
    {
      "start_date": "02/01/2024",
      "end_date": "02/02/2024",
      "status": 'No More Required',
      "task": "Feature X Development"
    },
    {
        "start_date": "02/01/2024",
        "end_date": "02/02/2024",
        "status": "In Hold",
        "task": "Bug Fixing"
    },
  ]

  constructor(private renderer: Renderer2, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.getTodos();
  }


  onTabChange(event: any) {
    this.selectedTab = event.index === 0 ? 'ACTIVE' : 'COMPLETED';
  }

  addTodo() {
    if (this.newTodoText.trim() !== '') {
      const startDate = new Date();
      const options: any = { month: '2-digit', day: '2-digit', year: 'numeric' };
      const formattedStartDate = startDate.toLocaleDateString('en-US', options);

      const data = {
        "start_date": formattedStartDate,
        "status": 'In Progress',
        "task": this.newTodoText.trim()
      }
      this.todos.unshift(data);
      this.getTodos();
      this.newTodoText = '';
      this.cdr.detectChanges();
    }
  }
  groupedTasks: any = {};

  getTodos() {
    const groupedTasks = {};
    this.todos.forEach(task => {
      const startDate = task.start_date;
      if (!groupedTasks[startDate]) {
        groupedTasks[startDate] = [];
      }
      groupedTasks[startDate].push(task);
    });

    const resultArray = Object.keys(groupedTasks).map(key => {
      return {
        key: key,
        value: groupedTasks[key]
      };
    });

    let data = resultArray.sort((a, b) => new Date(b.key).getTime() - new Date(a.key).getTime());

    // return resultArray;
    this.groupedTasks = data
  }


  editAction(parentIndex, childIndex): void {
    // Implement your edit logic here
    this.isUpdate = true;
    this.updateParentIndex = parentIndex;
    this.updateChildIndex = childIndex;
    console.log('Edit action clicked', this.groupedTasks[parentIndex].value[childIndex].task);
    this.newTodoText = this.groupedTasks[parentIndex].value[childIndex].task;
  }

  deleteAction(event): void {
    // Implement your delete logic here
    console.log('Delete action clicked', event);
  }

  trackByValue(index: number, item: any): any {
    console.log(index, item);
    return item.value;
  }

  setSelectedStatus(status1) {
    let index = this.statusOptions.findIndex(status => status.value == status1);
    return this.statusOptions[index];
  }

  menuLeft: number;
  menuTop: number;


  showMenu: any = [];

  toggleMenu(ind: number, index: number): void {
    // Toggle the menu for the clicked row
    this.groupedTasks[ind].value[index]['isOpen'] = !this.groupedTasks[ind].value[index]['isOpen'];


    for (let i = 0; i < this.groupedTasks[ind].value.length; i++) {
      if (i !== index) {
        this.groupedTasks[ind].value[i]['isOpen'] = false;
      }
    }
  }

  updateTodo() {
    this.isUpdate = false
    this.groupedTasks[this.updateParentIndex].value[this.updateChildIndex].task = this.newTodoText;
    this.newTodoText = null;
  }

  filteredTodos: any[] = [];
  getCompletedList() {
    this.filteredTodos = this.todos.filter(todo =>
      todo.status === 'No More Required' || todo.status === 'Completed'
    );

    return this.filteredTodos;
  }

  toggleMenuCompleted(index: any) {
    this.filteredTodos[index]['isOpen'] = !this.filteredTodos[index]['isOpen'];

    for (let i = 0; i < this.filteredTodos.length; i++) {
      if (i !== index) {
        this.filteredTodos[i]['isOpen'] = false;
      }
    }
  }
}
