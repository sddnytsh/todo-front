import React, { Component, createRef } from "react";
import "./App.css";

export default class App extends Component {
  state = {
    todos: [],
    input: "",
  };

  inputRef = createRef();

  componentDidMount() {
    this.fetchTodos();
  }

  fetchTodos = () => {
    fetch("http://localhost:5000/todos")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ todos: data });
      })
      .catch((error) => console.error("Error fetching data:", error));
  };

  handleInputChange = () => {
    this.setState({ input: this.inputRef.current.value });
  };

  handleAdd = () => {
    const { input } = this.state;
    if (input.trim() === "") return;
    fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input }),
    })
      .then((response) => response.json())
      .then((newTodo) => {
        this.setState((prevState) => ({
          todos: [...prevState.todos, newTodo],
          input: "",
        }));
      })
      .catch((error) => console.error("Error adding todo:", error));
  };

  handleDelete = (id) => {
    fetch(`http://localhost:5000/todos/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => {
        this.fetchTodos();
      })

      .catch((error) => console.error("Error deleting todo:", error));
  };

  render() {
    const { todos, input } = this.state;
    return (
      <div className="App">
        <h1>待办事项</h1>
        <div>
          <input
            type="text"
            ref={this.inputRef}
            placeholder="请输入待办事项"
            value={input}
            onChange={this.handleInputChange}
            required
          />
          <button onClick={this.handleAdd}>添加</button>
        </div>
        <ul>
          {todos.map((todo) => (
            <li key={todo._id}>
              {todo.text}
              <button onClick={() => this.handleDelete(todo._id)}>完成</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
