import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import './index.css'; // Tailwind CSS
import ShopContextProvider from './context/ShopContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    <ShopContextProvider> 
    <App/>
    </ShopContextProvider>
    </BrowserRouter>

);
