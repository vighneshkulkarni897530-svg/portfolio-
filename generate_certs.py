import os
from PIL import Image, ImageDraw

os.makedirs('public/certificates', exist_ok=True)

def draw_cert(filename, issuer, title, cert_type, date_str, credential_id, accent_color=(14, 116, 144)):
    w, h = 1200, 800
    img = Image.new('RGB', (w, h), (255, 255, 255))
    draw = ImageDraw.Draw(img)

    # Decorative border
    draw.rectangle([20, 20, w-20, h-20], outline=(226, 232, 240), width=2)
    draw.rectangle([32, 32, w-32, h-32], outline=accent_color, width=3)

    # Geometric corner facets (matching screenshot style)
    r, g, b = accent_color
    draw.polygon([(w-180, 32), (w-32, 32), (w-32, 180)], fill=(r, g, b))
    draw.polygon([(w-240, 32), (w-180, 32), (w-32, 240), (w-32, 180)], fill=(min(255, r+35), min(255, g+35), min(255, b+35)))
    draw.polygon([(32, h-180), (32, h-32), (180, h-32)], fill=(r, g, b))
    draw.polygon([(32, h-240), (32, h-180), (180, h-32), (240, h-32)], fill=(min(255, r+35), min(255, g+35), min(255, b+35)))

    # Issuer Badge at Top
    draw.rectangle([w//2 - 200, 60, w//2 + 200, 115], fill=(248, 250, 252), outline=(203, 213, 225), width=2)
    draw.text((w//2, 87), issuer.upper(), fill=accent_color, anchor='mm')

    # Certificate Type / Heading
    draw.text((w//2, 160), cert_type.upper(), fill=(100, 116, 139), anchor='mm')

    # Main Title
    draw.text((w//2, 240), title, fill=(15, 23, 42), anchor='mm')

    # Separator
    draw.line([(w//2 - 220, 290), (w//2 + 220, 290)], fill=accent_color, width=2)

    # Awarded to
    draw.text((w//2, 340), 'This is to certify that', fill=(100, 116, 139), anchor='mm')
    draw.text((w//2, 400), 'VIGHNESH KULKARNI', fill=(15, 23, 42), anchor='mm')
    draw.text((w//2, 460), 'has successfully completed all requirements and verified competencies.', fill=(71, 85, 105), anchor='mm')

    # Golden Seal in center
    seal_x, seal_y = w//2, 570
    draw.ellipse([seal_x - 48, seal_y - 48, seal_x + 48, seal_y + 48], fill=(245, 158, 11), outline=(217, 119, 6), width=3)
    draw.ellipse([seal_x - 40, seal_y - 40, seal_x + 40, seal_y + 40], outline=(254, 243, 199), width=2)
    draw.text((seal_x, seal_y - 8), 'OFFICIAL SEAL', fill=(255, 255, 255), anchor='mm')
    draw.text((seal_x, seal_y + 12), '★ VERIFIED ★', fill=(255, 255, 255), anchor='mm')

    # Left: Authorized Signatory
    draw.line([(120, 690), (380, 690)], fill=(148, 163, 184), width=2)
    draw.text((250, 715), 'Authorized Signature', fill=(71, 85, 105), anchor='mm')
    draw.text((250, 735), issuer, fill=(100, 116, 139), anchor='mm')

    # Right: Date & Verification ID
    draw.line([(w - 380, 690), (w - 120, 690)], fill=(148, 163, 184), width=2)
    draw.text((w - 250, 715), f'Completion: {date_str}', fill=(71, 85, 105), anchor='mm')
    draw.text((w - 250, 735), f'Credential ID: {credential_id}', fill=(100, 116, 139), anchor='mm')

    dest = os.path.join('public/certificates', filename)
    img.save(dest, 'PNG', quality=95)
    print(f'Successfully wrote {dest} ({os.path.getsize(dest)} bytes)')

certs = [
    ('pearson-python.png', 'Pearson', 'Introduction to Python with Python', 'Certificate of Completion', 'Nov 2026', 'PY-2026-10472', (14, 116, 144)),
    ('nasscom-ai-specialist.png', 'NASSCOM FutureSkills Prime', 'AI Specialist - BFSI Virtual Internship', 'Industry Credential', 'Oct 2026', 'NASSCOM-BFSI-2026', (79, 70, 229)),
    ('imarticus-c-cpp.png', 'Imarticus Learning', 'C & C++ Programming (Grade: A+)', 'Academic Graduation Certificate', 'May 2026', 'MJGGG4U60KBK', (13, 148, 136)),
    ('nptel-digital-marketing.png', 'NPTEL (Ministry of Education)', 'Digital Marketing in the AI Era (84% Elite)', 'Elite Certificate of Achievement', 'Sep 2026', 'NPTEL26MG139S587502034', (217, 119, 6)),
    ('imarticus-business-communication.png', 'Imarticus Learning', 'Business Communication (Grade: A+)', 'Professional Graduation Certificate', 'Jan 2026', '1EHUQA4YMMXAG', (124, 58, 237)),
    ('vortexa3-hackathon.png', 'Vortexa Committee', 'VORTEXA 3.0 National Hackathon', 'National Hackathon Certificate', 'Mar 2026', 'VORTEXA-3.0-HACK', (225, 29, 72)),
    ('dyp-eureka.png', 'Dr. D. Y. Patil Engineering', 'DYP Eureka Technical Symposium', 'Symposium Certificate of Recognition', 'Feb 2026', 'DYP-EUREKA-2026', (37, 99, 235)),
    ('zeal-eureka.png', 'Zeal College of Engineering', 'Zeal Eureka Technical Competition', 'State Level Certificate of Merit', 'Apr 2026', 'ZEAL-EUREKA-2026', (5, 150, 105)),
    ('cybersecurity-fundamentals.png', 'PromptShield Lab', 'Cybersecurity & LLM Guardrails Defense', 'Advanced Security Certification', '2026', 'PS-CYBER-2026', (99, 102, 241)),
    ('google-ai-essentials.png', 'Google', 'Google AI Essentials', 'Google Career Certificate', 'Feb 2025', 'GOOG-AI-2025', (66, 133, 244)),
    ('smart-india-hackathon.png', 'Ministry of Education', 'Smart India Hackathon Participation', 'Hackathon Participation Certificate', '2024', 'SIH-2024-NAT', (234, 88, 12))
]

for c in certs:
    draw_cert(*c)
print('All certificates generated cleanly!')

