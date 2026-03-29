import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "MyNextBlog — AI-Powered Blog Writer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #FAFAFA 0%, #F0ECFF 50%, #FAFAFA 100%)",
                    fontFamily: "system-ui, sans-serif",
                    position: "relative",
                }}
            >
                {/* Decorative circles */}
                <div
                    style={{
                        position: "absolute",
                        top: -80,
                        right: -80,
                        width: 300,
                        height: 300,
                        borderRadius: "50%",
                        background: "rgba(139, 92, 246, 0.08)",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: -60,
                        left: -60,
                        width: 200,
                        height: 200,
                        borderRadius: "50%",
                        background: "rgba(99, 102, 241, 0.06)",
                    }}
                />

                {/* Logo wordmark */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 24,
                    }}
                >
                    <span
                        style={{
                            fontSize: 32,
                            fontWeight: 800,
                            color: "#1A1A2E",
                            letterSpacing: "-0.03em",
                        }}
                    >
                        My
                    </span>
                    <span
                        style={{
                            fontSize: 32,
                            fontWeight: 800,
                            letterSpacing: "-0.03em",
                            background: "linear-gradient(90deg, #FBBF24, #F97316)",
                            backgroundClip: "text",
                            color: "transparent",
                        }}
                    >
                        Next
                    </span>
                    <span
                        style={{
                            fontSize: 32,
                            fontWeight: 700,
                            color: "rgba(26, 26, 46, 0.5)",
                            letterSpacing: "-0.03em",
                        }}
                    >
                        Blog
                    </span>
                </div>

                {/* Headline */}
                <div
                    style={{
                        fontSize: 56,
                        fontWeight: 800,
                        color: "#1A1A2E",
                        textAlign: "center",
                        lineHeight: 1.15,
                        letterSpacing: "-0.03em",
                        maxWidth: 800,
                        marginBottom: 16,
                    }}
                >
                    AI-Powered Blog Writer
                </div>

                {/* Subline */}
                <div
                    style={{
                        fontSize: 22,
                        color: "#6B7280",
                        textAlign: "center",
                        maxWidth: 600,
                        lineHeight: 1.5,
                    }}
                >
                    Research, write, and publish — powered by Claude Sonnet & FLUX AI
                </div>

                {/* Feature pills */}
                <div
                    style={{
                        display: "flex",
                        gap: 12,
                        marginTop: 32,
                    }}
                >
                    {["6 Languages", "8+ Platforms", "24 Templates"].map((label) => (
                        <div
                            key={label}
                            style={{
                                padding: "8px 20px",
                                borderRadius: 999,
                                background: "rgba(139, 92, 246, 0.08)",
                                color: "#8B5CF6",
                                fontSize: 16,
                                fontWeight: 600,
                            }}
                        >
                            {label}
                        </div>
                    ))}
                </div>
            </div>
        ),
        { ...size }
    )
}
