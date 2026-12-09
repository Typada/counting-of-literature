import {createRoot} from 'react-dom/client'
import './App.css'
import './index.css'
import {BookList} from "./ui/cards-and-list/BookList.tsx";
import {
    QueryClientProvider,
    QueryClient
} from "@tanstack/react-query";

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
        <BookList/>
    </QueryClientProvider>
)


