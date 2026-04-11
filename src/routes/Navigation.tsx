import {
    BrowserRouter as Router,
    Routes,        
    Route,
    NavLink
} from 'react-router'; 

import logo from '../assets/logo.svg';
import { RegisterPage, FormikBasicPage, FormikYupPage, FormikComponents, FormikAbstract, RegisterFormikPage, DynamicForm } from '../forms/pages';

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
                </li>
                <li>
                <NavLink 
                    to="/formik-yup" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                    >
                    Formik Yup
                </NavLink>
                </li>
                <li>
                <NavLink 
                    to="/formik-com" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Formik Component
                </NavLink>
                </li>
                <li>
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
                    to="/formik-register" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Register Formik
                </NavLink>
                </li>
                <li>
                <NavLink 
                    to="/dynamic" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    Dynamic Form
                </NavLink>
                </li>
                <li>
                <NavLink 
                    to="/about" 
                    className={({ isActive }) => isActive ? 'nav-active' : ''}
                    end
                >
                    About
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
                path="/formik-register" 
                element={<RegisterFormikPage />}
            />
            <Route 
                path="/dynamic" 
                element={<DynamicForm />}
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