"use client"

import { Globe } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt-br' | 'hi'

interface LanguageSelectorProps {
    value: Language
    onChange: (lang: Language) => void
    className?: string
}

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'es', label: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', label: 'French', flag: '🇫🇷' },
    { code: 'de', label: 'German', flag: '🇩🇪' },
    { code: 'pt-br', label: 'Portuguese (BR)', flag: '🇧🇷' },
    { code: 'hi', label: 'Hindi', flag: '🇮🇳' },
]

export function LanguageSelector({ value, onChange, className }: LanguageSelectorProps) {
    const currentLang = LANGUAGES.find(l => l.code === value) || LANGUAGES[0]

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className={`h-11 rounded-xl border-muted/20 bg-card px-4 gap-3 hover:bg-muted/10 transition-all duration-300 font-bold text-xs tracking-widest uppercase ${className}`}
                >
                    <span className="text-lg">{currentLang.flag}</span>
                    <span className="hidden sm:inline">{currentLang.label}</span>
                    <Globe className="w-4 h-4 text-muted-foreground ml-auto" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px] rounded-2xl border-muted/20 bg-card p-2 shadow-2xl">
                {LANGUAGES.map((lang) => (
                    <DropdownMenuItem
                        key={lang.code}
                        onClick={() => onChange(lang.code)}
                        className={`rounded-xl h-10 font-bold text-xs gap-3 transition-colors ${value === lang.code
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-muted/50"
                            }`}
                    >
                        <span className="text-base">{lang.flag}</span>
                        {lang.label}
                        {value === lang.code && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
