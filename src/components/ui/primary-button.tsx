import React from 'react'
import { Button } from './button'

export default function PrimaryButton({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
    return (
        <div className="flex items-center gap-3">
            <Button
                className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                onClick={onClick}
            >
                {children}
            </Button>
        </div>
    )
}
