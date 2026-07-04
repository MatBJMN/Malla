from PIL import Image, ImageDraw, ImageFont, ImageFilter

w, h = 900, 1600
img = Image.new('RGB', (w, h), '#4f46e5')
d = ImageDraw.Draw(img)

for y in range(h):
    ratio = y / h
    r = int(59 + (236-59)*ratio)
    g = int(130 + (165-130)*ratio)
    b = int(246 + (255-246)*ratio)
    d.line([(0, y), (w, y)], fill=(r, g, b))

for cx, cy, rad, col in [
    (220, 280, 180, (255, 255, 255, 100)),
    (700, 230, 120, (255, 255, 255, 90)),
    (500, 1250, 260, (255, 255, 255, 60)),
]:
    circle = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(circle)
    draw.ellipse((cx-rad, cy-rad, cx+rad, cy+rad), fill=col)
    circle = circle.filter(ImageFilter.GaussianBlur(28))
    img = Image.alpha_composite(img.convert('RGBA'), circle)

pad = 40
screen = Image.new('RGBA', (w - pad*2, h - pad*2), (255, 255, 255, 30))
zd = ImageDraw.Draw(screen)
zd.rounded_rectangle((0, 0, screen.width, screen.height), radius=70, fill=(255, 255, 255, 30))
zd.rounded_rectangle((24, 24, screen.width-24, screen.height-24), radius=62, fill=(255, 255, 255, 16))

try:
    font_title = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 36)
    font_text = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 20)
    font_button = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 22)
except Exception:
    font_title = ImageFont.load_default()
    font_text = ImageFont.load_default()
    font_button = ImageFont.load_default()

cards = [
    (50, 60, 830, 200, 'Bienvenido a Malla Smart', 'Diseña tu semestre con vidrio líquido.'),
    (50, 240, 830, 360, 'Materias', 'Créditos, prerrequisitos y desbloqueos.'),
    (50, 420, 830, 540, 'Calendario', 'Agenda tus evaluaciones con facilidad.'),
]
for x0, y0, x1, y1, title, text in cards:
    zd.rounded_rectangle((x0, y0, x1, y1), radius=34, fill=(255, 255, 255, 210), outline=(255, 255, 255, 240), width=2)
    zd.text((x0+24, y0+24), title, fill=(15, 23, 42), font=font_title)
    zd.text((x0+24, y0+70), text, fill=(55, 65, 81), font=font_text)

btns = [((50, 760, 430, 840), 'Agregar materia'), ((470, 760, 850, 840), 'Agregar evaluación')]
for (x0, y0, x1, y1), text in btns:
    zd.rounded_rectangle((x0, y0, x1, y1), radius=30, fill=(255, 255, 255, 228), outline=(255, 255, 255, 255), width=2)
    zd.text((x0+24, y0+22), text, fill=(37, 99, 235), font=font_button)

status_items = [
    ('Desbloqueadas', '6 materias'),
    ('Por completar', '3 evaluaciones'),
    ('Créditos', '18 / 24'),
]
for i, (title, value) in enumerate(status_items):
    y = 920 + i * 110
    zd.rounded_rectangle((50, y, 830, y+90), radius=28, fill=(255, 255, 255, 210), outline=(255, 255, 255, 240), width=2)
    zd.text((70, y+18), title, fill=(17, 24, 39), font=font_text)
    zd.text((70, y+48), value, fill=(37, 99, 235), font=font_button)

img = img.convert('RGBA')
img.paste(screen, (pad, pad), screen)
img.save('glass_preview.png')
print('glass_preview.png created')
