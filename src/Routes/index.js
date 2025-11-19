import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
//import Login from '../Pages/Login';
import Login from '../Pages/Auth/Login';
import LoginLayout from '../Layout/LoginLayout';
import Layout from '../Layout/Layout';
import ErrorPage from '../Pages/ErrorPage';
import MainScreen from '../Pages/MainScreen';
import MapScreen from '../Pages/MapScreen';
import AboutUsScreen from '../Pages/AboutUsScreen';
import TehillimScreen from '../Pages/TehilimScreen';
import ContactUsScreen from '../Pages/ContactUsScreen';
import ClosestTombScreen from '../Pages/ClosestTombScreen';
import UserHistoryScreen from '../Pages/UserHistoryScreen';
import SearchTombScreen from '../Pages/SearchTombScreen';
import PlanARoute from '../Pages/PlanARoute';
import PremiumScreen from '../Pages/PremiumScreen';
import Register from '../Pages/Auth/Register';
import { getAccessToken } from '../Utils/GeneralFunctions';

const isAuthenticated = () => {
    //TODO check auth token validity
    const inAuthenticated = !!getAccessToken();
    console.log('inAuthenticated', inAuthenticated);

    return inAuthenticated;
};

const PrivateRoute = ({ children }) => {
    const path = (typeof window !== 'undefined' && window.location && window.location.pathname)
        ? window.location.pathname.toLowerCase()
        : '';
    // Allow unauthenticated access to the Register page
    if (isAuthenticated() || path.includes('/register')) {
        return children;
    }
    return <Navigate to="/Login" replace />;
};

const RoutesComp = () => (
    <Routes>
        <Route errorElement={<ErrorPage />}>
            {/* <Route path="/Login" element={<Login />} /> */}
            <Route path="login" element={<LoginLayout />}>
                <Route index element={<Login />} />
            </Route>
            <Route path="/" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <MainScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="AboutUs" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <AboutUsScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="ContactUs" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <ContactUsScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="main" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <MainScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="TehillimScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <TehillimScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="home" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <MainScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="MapScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <MapScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="ClosestTombScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <ClosestTombScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="UserHistoryScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <UserHistoryScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="SearchTombScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <SearchTombScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="PlanARoute" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <PlanARoute />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="PremiumScreen" element={<Layout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <PremiumScreen />
                        </PrivateRoute>
                    }
                />
            </Route>
            <Route path="Register" element={<LoginLayout />}>
                <Route
                    index
                    element={
                        <PrivateRoute>
                            <Register />
                        </PrivateRoute>
                    }
                />
            </Route>
        </Route>
    </Routes>
);

export default RoutesComp;