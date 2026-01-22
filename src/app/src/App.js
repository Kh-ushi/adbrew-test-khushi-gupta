import './App.css';
import logo from './logo.svg';
// import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

import TodosPage from './Pages/TodosPage';


export function App() {
  return (
      // <Switch>
      //   <Route path="/" element={<TodoForm />} />
      // </Switch>
     <TodosPage/>
  );
}

export default App;
