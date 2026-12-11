import {createRoot} from 'react-dom/client'
import './App.css'
import './index.css'
import {BookList} from "./ui/cards-and-list/BookList.tsx";
import {
    QueryClientProvider,
    QueryClient
} from "@tanstack/react-query";

import {Calculator} from "./ui/cards-and-list/calculator/Calculator.tsx";

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
        <div className="layout">
            <main className="layout__content">
                <BookList/>
            </main>
            <aside className="layout__aside">
                <Calculator/>
            </aside>
        </div>
    </QueryClientProvider>
)


