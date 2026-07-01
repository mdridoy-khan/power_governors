import type { RootState } from '@/lib/redux/store';
import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function ProtectedRouteProvider({ children }: { children: React.ReactNode }) {
    const { user } = useSelector((state: RootState) => state.auth);
    if (!user) {
        return <Navigate to="/signin" />
    }
    return (
        <>
            {children}
        </>
    )
}
