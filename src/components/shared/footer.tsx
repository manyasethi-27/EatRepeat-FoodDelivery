import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container mx-auto flex flex-col gap-6 py-8 md:py-12 px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold text-lg text-primary font-heading">FoodDelivery</h3>
                        <p className="text-sm text-muted-foreground">Premium food delivery service. Quality you can taste, speed you can trust.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Company</h4>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Careers</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Support</h4>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Help Center</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="font-semibold">Contact</h4>
                        <p className="text-sm text-muted-foreground">support@fooddelivery.com</p>
                        <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between border-t pt-4">
                    <p className="text-xs text-muted-foreground">© 2026 FoodDelivery Inc. All rights reserved.</p>
                    <div className="flex gap-4 mt-2 md:mt-0">
                        {/* Social icons placeholders */}
                        <div className="w-5 h-5 bg-muted-foreground/20 rounded-full" />
                        <div className="w-5 h-5 bg-muted-foreground/20 rounded-full" />
                        <div className="w-5 h-5 bg-muted-foreground/20 rounded-full" />
                    </div>
                </div>
            </div>
        </footer>
    )
}
