// layout.tsx
// pretty obvi, but root layout file. simply places everything under html.


export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            {children}
        </html>
    )
}
