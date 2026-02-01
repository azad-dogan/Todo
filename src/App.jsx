import { useEffect, useState } from "react";
import ListItem from "./components/list-item";
import Form from "./components/form";
import axios from "axios";
import api from "./api";




const App = () => {
  // .todo verilerini sakladığımız state
  const [todos, setTodos] = useState([]);

  // useEffect ile componentin ekrana basılma anında fonksiyon çalıştır
  useEffect(() => {
  
    const params = {_sort: "date", _order: "desc"};
      // apı den todoları atmak için get isteği
    api.get("/todos", { params })
      .then((res) => setTodos(res.data));
  }, []);




  // silme fonksiyonu
  const deleteTodo = (id) => {

      // 
      api.delete(`/todos/${id}`)

      // apı isteği başarılı olursa bildirim stateden kaldır
      .then(() => setTodos(todos.filter((todo) => todo.id !== id)))
  }

  // ekleme fonksiyonu
  const createTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  }


  return (
    <div className="container">
      <header>
        <h1>Todo App</h1>
        <p>Pratik için basit CRUD uygulaması</p>
      </header>
      <Form createTodo={createTodo} />

      <div className="list">
        {todos.map((todo) => (
          <ListItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
        ))}
      </div>
    </div>
  )
}
export default App;
