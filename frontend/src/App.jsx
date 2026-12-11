
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Faculty from './pages/Faculty';

function App() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Dashboard />} />

                <Route path="/students" element={<Students />} />

                <Route path="/faculty" element={<Faculty />} />

                <Route
                    path="*"
                    element={
                        <div className="container p-5 text-center">
                            <h2>404 - Page Not Found</h2>
                        </div>
                    }
                />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
