export function BlogHero() {
    return (
        <section className="pt-32 pb-16 relative overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/3 w-150 h-100 bg-violet/8 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-100 h-75 bg-teal/5 rounded-full blur-[100px]" />
            </div>
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h1 className="text-5xl md:text-6xl font-black mb-5 tracking-tighter font-display">
                    Blog
                </h1>
                <p className="text-lg text-ink-soft max-w-2xl mx-auto">
                    AI content creation tips, blogging strategies, and platform integration guides
                </p>
            </div>
        </section>
    )
}
