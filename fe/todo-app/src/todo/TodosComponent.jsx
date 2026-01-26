import React, {Component} from 'react'

class TodosComponent extends Component {

    constructor(props) {
        super(props);
        this.state = {
            todos: [
             {id:1, task:'gym', description: 'finished', completed: false},
             {id:2, task:'yoga', description: 'incompleted', completed: false},
             {id:3, task:'breakfast', description: 'not started', completed: false}
            ]
        }
    }

    handleToggleCompleted = (id) => {
        this.setState(prevState => ({
            todos: prevState.todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        }));
    }

    render() {
        return (
            <div>
            <h1>Todo List</h1>
            <div className="container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>
                                Completed
                            </th>
                            <th>
                                ID
                            </th>
                            <th>
                                Description
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                       { this.state.todos.map(
                            todo =>
                            <tr key={todo.id}>
                            <td>
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => this.handleToggleCompleted(todo.id)}
                                />
                            </td>
                            <td>
                               {todo.id} 
                            </td>
                            <td style={todo.completed ? {textDecoration: 'line-through'} : {}}>
                                {todo.description}
                            </td>
                        </tr>
                        )
                       }
                    </tbody>
                </table>
            </div>
            </div>
        )
    }
}
export default TodosComponent;