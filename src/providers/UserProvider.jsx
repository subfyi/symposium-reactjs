import React, {useContext} from 'react';
import {useFetch} from "react-admin-base";

const UserContext = React.createContext();

export function useUser() {
    return useContext(UserContext);
}

export function UserProvider({children}) {
    const [user] = useFetch('/user/me');

    if (!user)
        return null;

    const normalizedUser = {
        ...user,
        role: user.role ?? (user.type >= 1024 ? 8 : 1),
        name: user.name ?? user.first_name,
        surname: user.surname ?? user.last_name
    };

    return <UserContext.Provider value={normalizedUser}>
        {children}
    </UserContext.Provider>
}
