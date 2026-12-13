import './App.css';
import { Routing } from './components/routing';
import { BrowserRouter } from "react-router-dom";
import { Menu } from './components/menu';
import { Provider } from 'react-redux';
import { mystore } from './redux/store';

function App() {
  return <Provider store={mystore}>
    <BrowserRouter>
    <Menu/>
    <Routing/>
    </BrowserRouter>
  </Provider>
}

export default App;
