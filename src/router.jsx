import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./components/ProductDetails";
import Cart from "./pages/Cart";
import ProtectedRouter from "./ProtectedRouter";
import Checkout from "./pages/Checkout";
import ProfileLayout from "./pages/profile/ProfileLayout";
import ProfileInfo from "./pages/profile/ProfileInfo";
import ProfileOrder from "./pages/profile/ProfileOrders";
const router = createBrowserRouter([

    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "product/:id",
                element: <ProductDetails />
            },
            {
                element: <ProtectedRouter />,
                children:[
                    {
                        path:'cart',
                        element: <Cart />,
 
                    },
                    {
                        path:'checkout',
                        element:<Checkout />
                    },
                    {
                        path:"profile",
                        element:<ProfileLayout />,
                        children:[
                            {
                                index:true,
                                element:<ProfileInfo />
                            },
                            {
                                path:"orders",
                                element:<ProfileOrder />
                            }
                        ]
                    }

                ]
            }
        ]

    },

    {
        element: <AuthLayout />,
        children: [
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register /> 
            }
        ]
    }



]);
export default router;