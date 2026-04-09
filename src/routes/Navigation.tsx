import {
    BrowserRouter as Router,
    Routes,        
    Route,
    NavLink
} from 'react-router'; 

import logo from '../assets/logo.svg';
import { RegisterPage, FormikBasicPage, FormikYupPage, FormikComponents, FormikAbstract } from '../forms/pages';

export const Navigation = () => {
    return (
        <Router>
        <div className="main-layout">
            <nav>
            <img src={logo} alt="React Logo" />
            <ul>
                <li>
                <NavLink 
                    to="/register" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end  
                >
                    Register Page
                </NavLink>
                </li>
                <li>
                <NavLink 
                    to="/formik-basic" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Formik Basic
                </NavLink>
                <NavLink 
                    to="/formik-yup" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Formik Yup
                </NavLink>
                <NavLink 
                    to="/formik-com" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Formik Component
                </NavLink>
                <NavLink 
                    to="/formik-abs" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Formik Abstract
                </NavLink>
                </li>
                <li>
                <NavLink 
                    to="/users" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Users
                </NavLink>
                </li>
            </ul>
            </nav>

            <Routes>  
            <Route 
                path="/register" 
                element={<RegisterPage />}  
            />
            <Route 
                path="/formik-basic" 
                element={<FormikBasicPage />}
            />
            <Route 
                path="/formik-yup" 
                element={<FormikYupPage />}
            />
            <Route 
                path="/formik-com" 
                element={<FormikComponents />}
            />
            <Route 
                path="/formik-abs" 
                element={<FormikAbstract />}
            />
            <Route 
                path="/about" 
                element={<h1>About</h1>}
            />
            </Routes>
        </div>
        </Router>
    );
};