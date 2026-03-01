import pdfplumber

pdf_path = r"c:\Users\Gabriel\Desktop\Web Apps\Autoblogger V1\public\Web-app SaaS platform.pdf"
output_path = r"c:\Users\Gabriel\Desktop\Web Apps\Autoblogger V1\scripts\saas_guide_content.txt"

with pdfplumber.open(pdf_path) as pdf:
    with open(output_path, 'w', encoding='utf-8') as f:
        for i, page in enumerate(pdf.pages):
            f.write(f"\n--- PAGE {i+1} ---\n\n")
            text = page.extract_text()
            if text:
                f.write(text)
            else:
                f.write("[No text extracted from this page]")
            f.write("\n")

print(f"Extracted {len(pdf.pages)} pages to {output_path}")
