export function Footer() {
    return (
        <footer className="border-t border-border bg-background py-8 text-center text-sm text-muted-foreground">
            <div className="mx-auto max-w-5xl px-4">
                <p className="font-serif">&copy; {new Date().getFullYear()} DoctorX.AI. All rights reserved.</p>
            </div>
        </footer>
    )
}
