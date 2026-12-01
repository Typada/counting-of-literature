import {createRoot} from 'react-dom/client'
import './App.css'
import './index.css'
import {BookList} from "./ui/BookList.tsx";

createRoot(document.getElementById('root')!).render(
    <BookList />
)


