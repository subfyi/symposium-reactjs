import './App.scss';


import {App, Authorized, AuthProvider, ForgotPasswordRoute, LoginRoute, NotAuthorized, RegisterRoute} from 'react-admin-base';
import {Login, MainLayout, Reset, ThemeOptionProvider} from 'react-admin-base-tabler';
import {BootstrapOptionsProvider} from 'react-admin-base-bootstrap';
import MenuSidebar from "./MenuSidebar";
import Router from "./Router";
import MenuHeader from "./MenuHeader";
import Footer from "./Footer";
import {UserProvider} from "./providers/UserProvider";
import LanguageProvider from "./providers/LanguageProvider";
import UploadConfig from './providers/UploadConfig';
import Register from "./start/Register";
import {BrowserRouter} from 'react-router-dom';
import {apiEndpoint} from './config/api.mjs';

function BaseApp() {
    return (
        <div className="symposium-admin">
        <BrowserRouter basename={import.meta.env.BASE_URL || undefined}>
            <App
                id={import.meta.env.VITE_APP_ID || 'iseser'}
                name={import.meta.env.VITE_APP_NAME || 'ISESER'}
                endpoint={apiEndpoint}
                logo={`${import.meta.env.BASE_URL}logo.png`}
            >
                <ThemeOptionProvider noLoginBanner>
                <BootstrapOptionsProvider noCloseModal>
                <AuthProvider
                    tokenEndpoint="/token"
                    client_id={import.meta.env.VITE_CLIENT_ID || 'symposium-admin'}
                    client_secret={import.meta.env.VITE_CLIENT_SECRET}
                >
                    <LanguageProvider>
                        <NotAuthorized>
                            <LoginRoute>
                                <Login/>
                            </LoginRoute>
                            <ForgotPasswordRoute>
                                <Reset/>
                            </ForgotPasswordRoute>
                            <RegisterRoute>
                                <Register/>
                            </RegisterRoute>
                        </NotAuthorized>
                        <Authorized>
                            <UserProvider>
                                <UploadConfig>
                                    <MainLayout>
                                        <MenuHeader/>
                                        <MenuSidebar/>
                                        <Router/>
                                        <Footer/>
                                    </MainLayout>
                                </UploadConfig>
                            </UserProvider>
                        </Authorized>
                    </LanguageProvider>
                </AuthProvider>
                </BootstrapOptionsProvider>
                </ThemeOptionProvider>
            </App>
        </BrowserRouter>
        </div>
    );
}

export default BaseApp;
