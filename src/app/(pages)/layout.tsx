import React from "react"


type Props = {
    children: React.ReactNode
}

export default function pagesLayout({ children }: Props) {
    return (
        <>
            {children}
        </>
    )
}