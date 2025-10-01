import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from '../../domain/home/pages/Home.page.jsx';
import Error404 from '../../domain/error/pages/Error404.page.jsx';
import { LoginPage } from '../../domain/auth/auth.page.jsx';
import { PublicRouter } from './public.router.jsx';
import { ProtectedRouter } from './protected.route.jsx';

export const RouterApp = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/login' element={
                    <PublicRouter>
                        <LoginPage />
                </PublicRouter>} />

                
                <Route path='/' element={
                    <ProtectedRouter>
                        <Home />
                </ProtectedRouter>} />

                <Route path='*' element={<Error404 />} />
            </Routes>
        </BrowserRouter>
    )
}