import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

import StudentsApp from './StudentsApp.jsx';
import { AddForm } from './AddForm.jsx';
import { UpdateForm } from './UpdateForm.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ToastContainer position="top-left" autoClose={3000} />

            <Suspense fallback={<p>Loading...</p>}>
                <Routes>
                    <Route path="/" element={<StudentsApp />} />
                    <Route path="/students" element={<StudentsApp />} />
                    <Route path="/add" element={<AddForm />} />
                    <Route path="/update/:id" element={<UpdateForm />} />
                    <Route path="/logout" element={<p>Logging out...</p>} />
                    <Route path="*" element={<p>Page not found</p>} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    </StrictMode>
);