import "./App.css";
import { Routes, Route } from "react-router-dom";

import { lazy, Suspense } from "react";
import store from "./components/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "./components/store";
import axiosInstance from "./hooks/axios";
import { ProductProvider } from "./context/productContext";
import { GlobalFunctionProvider } from "./context/functionsContext";
import { fun } from "./screens/SignUp";
import { ThemeProvider } from "./context/themeContext";
import Cookies from "js-cookie";
import ProtectedRoute from "./components/protectedRoute";
import Dashboard from "./screens/dashboard";
import { GoogleOAuthProvider } from "@react-oauth/google";
import GitHubCallback from "./screens/GitHubCallback";
import FacebookCallback from "./screens/FacebookCallback";
import CartScreen from "./screens/CartScreen";
import AdminRoute from "./components/adminProtected";
import Cancel from "./screens/Cancel";
import Success from "./screens/Success";
import Subscription from "./screens/Subscription";
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

createChat({
	webhookUrl: 'http://localhost:5678/webhook/daaae5e0-ea49-4df1-a87a-bb7290543301/chat',
	webhookConfig: {
		method: 'POST',
		headers: {}
	},
	target: '#n8n-chat',
	mode: 'window',
	chatInputKey: 'chatInput',
	chatSessionKey: 'sessionId',
	loadPreviousSession: true,
	metadata: {},
	showWelcomeScreen: false,
	defaultLanguage: 'en',
	initialMessages: [
		'Hi there!',
		'Welcome to Mercenta. How can I assist you today?'
	],
	i18n: {
		en: {
			title: 'Hi there!',
			subtitle: "Start a chat. We're here to help you 24/7.",
			footer: '',
			getStarted: 'New Conversation',
			inputPlaceholder: 'Type your question..',
		},
	},
	enableStreaming: false,
});
const Main = lazy(() => import("./screens/Main"));
const About = lazy(() => import("./screens/about"));
const ProductPage = lazy(() => import("./screens/productPage"));
const Login = lazy(() => import("./screens/Login"));
const SignUp = lazy(() => import("./screens/SignUp"));
global.axios = axiosInstance;


function App() {
  return (
    <GoogleOAuthProvider clientId="182936880032-0dlh0lj0516ivn567fccj0703s1gem1e.apps.googleusercontent.com">
      <ThemeProvider>
        <GlobalFunctionProvider>
          <ProductProvider>
            <Provider store={store}>
              <Suspense
                fallback={
                  <div className="flex items-center justify-center h-screen bg-gray-50">
                    <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                  </div>
                }
              >
                <PersistGate loading={null} persistor={persistor}>
                  <Routes>
                    <Route
                      path="/Main"
                      element={
                        <ProtectedRoute>
                          <Main />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/dash"
                      element={
                        <AdminRoute>
                          <Dashboard />
                        </AdminRoute>
                      }
                    />
                    <Route path="/About" element={<About />} />
                    <Route path="/ProductPage" element={<ProductPage />} />
                    <Route path="/" element={<Login />} />
                    <Route
                      path="/SignUp"
                      element={<SignUp />}
                      loader={() => {
                        fun();
                      }}
                    />
                    <Route path="/CartScreen" element={<CartScreen />} />
                    <Route
                      path="/github-callback"
                      element={<GitHubCallback />}
                    />
                    <Route
                      path="/facebook-callback"
                      element={<FacebookCallback />}
                    />
                    <Route path="/cancel" element={<Cancel />} />
                    <Route path="/success" element={<Success />} />
                    <Route path="/subscription" element={<Subscription />} />
                  </Routes>
                </PersistGate>
              </Suspense>
            </Provider>
          </ProductProvider>
        </GlobalFunctionProvider>
      </ThemeProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
