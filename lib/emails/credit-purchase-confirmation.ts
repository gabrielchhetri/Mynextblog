import { resend } from '@/lib/resend'

interface CreditPurchaseEmailParams {
    userEmail: string
    userName: string
    creditsAdded: number
    amount: number
    newTotal: number
    productName: string
}

export async function sendCreditPurchaseEmail(params: CreditPurchaseEmailParams) {
    const emailHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F9FAFB; margin: 0; padding: 0; }
                .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
                .header { text-align: center; margin-bottom: 32px; }
                .logo { font-size: 28px; font-weight: 900; color: #E8321A; letter-spacing: -1px; }
                .logo span { color: #111827; }
                .content { background: #ffffff; border-radius: 24px; padding: 48px; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
                .success-badge { background: #ECFDF5; color: #10B981; padding: 8px 16px; border-radius: 100px; display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: 13px; border: 1px solid #D1FAE5; }
                .heading { font-size: 28px; font-weight: 900; color: #111827; margin: 24px 0 8px; letter-spacing: -0.5px; }
                .subtext { color: #6B7280; font-size: 15px; line-height: 1.6; margin: 0 0 32px; }
                .credits-box { background: linear-gradient(135deg, #E8321A 0%, #C01A06 100%); color: white; border-radius: 16px; padding: 32px; text-align: center; margin: 0 0 32px; }
                .credits-label { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.85; }
                .credits-number { font-size: 56px; font-weight: 900; margin: 8px 0; line-height: 1; }
                .credits-sub { font-size: 14px; opacity: 0.85; }
                .details { background: #F9FAFB; border-radius: 12px; padding: 4px 0; margin: 0 0 32px; }
                .detail-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; border-bottom: 1px solid #F3F4F6; }
                .detail-row:last-child { border-bottom: none; }
                .detail-label { color: #6B7280; font-size: 13px; }
                .detail-value { color: #111827; font-weight: 700; font-size: 13px; }
                .cta-button { background: #E8321A; color: white !important; padding: 16px 40px; border-radius: 12px; text-decoration: none; display: inline-block; font-weight: 700; font-size: 15px; margin-top: 8px; }
                .note { background: #FFF7ED; border: 1px solid #FED7AA; border-radius: 12px; padding: 16px 20px; margin: 24px 0 0; }
                .note p { color: #92400E; font-size: 13px; margin: 0; line-height: 1.6; }
                .footer { text-align: center; margin-top: 32px; color: #9CA3AF; font-size: 12px; line-height: 1.8; }
                .footer a { color: #E8321A; text-decoration: none; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <div className="logo">MyNext<span>Blog</span></div>
                </div>

                <div class="content">
                    <span class="success-badge">✓ Payment Confirmed</span>

                    <h1 class="heading">Credits Added!</h1>
                    <p class="subtext">
                        Hi ${params.userName || 'there'}, your account has been topped up 
                        and you're ready to generate amazing content.
                    </p>

                    <div class="credits-box">
                        <div class="credits-label">New Account Balance</div>
                        <div class="credits-number">${params.newTotal}</div>
                        <div class="credits-sub">Total Credits Available</div>
                    </div>

                    <div class="details">
                        <div class="detail-row">
                            <span class="detail-label">Product</span>
                            <span class="detail-value">${params.productName}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Credits Added</span>
                            <span class="detail-value" style="color: #E8321A;">+${params.creditsAdded}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Amount Charged</span>
                            <span class="detail-value">$${params.amount.toFixed(2)} USD</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Date</span>
                            <span class="detail-value">
                                ${new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    })}
                            </span>
                        </div>
                    </div>

                    <center>
                        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard/new" class="cta-button">
                            Start Generating Content →
                        </a>
                    </center>

                    <div class="note">
                        <p>💡 <strong>Tip:</strong> Your credits never expire. Use them anytime to generate 
                        blog posts, articles, and multilingual content.</p>
                    </div>
                </div>

                <div class="footer">
                    <p>Questions? Email us at <a href="mailto:support@mynextblog.com">support@mynextblog.com</a></p>
                    <p>© 2026 MyNextBlog · <a href="${process.env.NEXT_PUBLIC_APP_URL}/unsubscribe?email=${encodeURIComponent(params.userEmail)}">Unsubscribe</a></p>
                </div>
            </div>
        </body>
        </html>
    `

    try {
        const { data, error } = await resend.emails.send({
            from: `MyNextBlog <noreply@${process.env.EMAIL_FROM_DOMAIN || 'resend.dev'}>`,
            to: params.userEmail,
            subject: `✓ ${params.creditsAdded} Credits Added to Your MyNextBlog Account`,
            html: emailHtml,
        })

        if (error) {
            console.error('[Resend] Failed to send email:', error)
            return { success: false, error }
        }

        console.log(`[Resend] ✅ Confirmation sent to ${params.userEmail}`, data)
        return { success: true, data }
    } catch (error) {
        console.error('[Resend] Unexpected error:', error)
        return { success: false, error }
    }
}
