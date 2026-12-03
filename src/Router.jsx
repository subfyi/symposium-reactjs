import {Navigate, Route, Routes} from 'react-router-dom';

import {useUser} from './components/UserProvider';

import Profile from "./pages/Profile/Edit";
import User from "./pages/User/Users";

import RoleList from "./pages/Role/List";

import Submission from "./pages/Submission/List";
import SubmissionDeleted from "./pages/Submission/Deleted";

import Author from "./pages/Authors/List";

import Citations from "./pages/Citations/List";

import Keywords from "./pages/Keywords/List";

import Languages from "./pages/Languages/List";

import Publishers from "./pages/Publishers/List";

import Subjects from "./pages/Subjects/List";
import Notifications from './pages/Notifications';
import CatalogPage from './pages/CatalogPage';

export default function Router() {
    const user = useUser();

    return <Routes>

        {user.role >= 8 && <Route path="/user/*" element={<User/>}/>}
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/notifications" element={<Notifications/>}/>

        {user.role >= 8 && <Route path="/submission/deleted" element={<SubmissionDeleted/>}/>}
        {user.role >= 1 && <Route path="/submission/*" element={<Submission/>}/>}

        {user.role >= 8 && <Route path="/author/*" element={<Author/>}/>}
        {user.role >= 8 && <Route path="/citation/*" element={<Citations/>}/>}
        {user.role >= 8 && <Route path="/keyword/*" element={<Keywords/>}/>}
        {user.role >= 8 && <Route path="/language/*" element={<CatalogPage/>}/>}
        {user.role >= 8 && <Route path="/typepresentation" element={<CatalogPage endpoint="/typepresentation" title="Presentation Types"/>}/>}
        {user.role >= 8 && <Route path="/typepublish" element={<CatalogPage endpoint="/typepublish" title="Publish Types"/>}/>}
        {user.role >= 8 && <Route path="/typetopic" element={<CatalogPage endpoint="/typetopic" title="Topics"/>}/>}
        {user.role >= 8 && <Route path="/publisher/*" element={<Publishers/>}/>}
        {user.role >= 8 && <Route path="/subject/*" element={<Subjects/>}/>}
        {user.role >= 8 && <Route path="/roles/*" element={<RoleList/>}/>}

        <Route path="*" element={<Navigate to="/submission"/>}/>
    </Routes>;
}



