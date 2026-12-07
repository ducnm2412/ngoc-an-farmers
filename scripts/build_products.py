"""Gom dữ liệu sản phẩm từ các file JSON/xlsx trong public/ thành src/data/products.json.

Chạy lại khi thêm ảnh hoặc sửa giá:  python -X utf8 scripts/build_products.py
"""
import json
import os
import re
import unicodedata
from collections import OrderedDict

import openpyxl

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')
OUT = os.path.join(ROOT, 'src', 'data', 'products.json')
IMG_EXT = ('.jpg', '.jpeg', '.png', '.webp')


def slugify(s):
    s = s.replace('đ', 'd').replace('Đ', 'D')
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def url(*parts):
    return '/' + '/'.join(parts)


def num(v):
    return int(v) if isinstance(v, (int, float)) and v > 0 else None


OCCASION_RULES = [
    ('sinh-nhat', r'sinh nhật|birthday'),
    ('20-11', r'20/11|20-11|nhà giáo|thầy cô|tri ân'),
    ('8-3', r'8/3|8-3|08-03|phụ nữ'),
    ('20-10', r'20/10|20-10'),
    ('14-2', r'valentine|14/2|trái tim|tình yêu|người yêu'),
    ('khai-truong', r'khai trương'),
    ('tan-gia', r'tân gia'),
    ('cung-gio', r'giỗ|cúng|kính lễ|ngũ quả|mâm|chùa|lễ tết'),
    ('chia-buon', r'viếng|chia buồn|phân ưu|tang|tiễn biệt|vĩnh biệt'),
    ('tet', r'tết'),
    ('tham-benh', r'thăm bệnh|thăm ốm|sức khỏe|sức khoẻ'),
    ('tot-nghiep', r'tốt nghiệp'),
]


def occasions_from(text):
    t = (text or '').lower()
    return [k for k, pat in OCCASION_RULES if re.search(pat, t)]


products = []
used_ids = set()


def clean_name(name):
    name = re.sub(r'\s+EUS\d+', '', name.strip())      # mã sản phẩm của shop nguồn
    name = re.sub(r'\s+\d{3,4}$', '', name)            # hậu tố số trơ trọi: "... 2000"
    if name.isupper():
        name = name.capitalize()
    return name


def add(p):
    p['name'] = clean_name(p['name'])
    p['description'] = re.sub(r'\s+EUS\d+', '', p.get('description') or '')
    base = p.get('id') or slugify(p['name'])
    pid, n = base, 2
    while pid in used_ids:
        pid, n = f'{base}-{n}', n + 1
    used_ids.add(pid)
    p['id'] = pid
    p.setdefault('oldPrice', None)
    p.setdefault('subs', [])
    p['occasions'] = sorted(set(p.get('occasions', [])))
    p.setdefault('vietnam', False)
    if p['oldPrice'] and p['price'] and p['oldPrice'] <= p['price']:
        p['oldPrice'] = None
    products.append(p)


# ---------- 1. Hoa tươi ----------
HOA_FOLDERS = OrderedDict([
    ('hoa-huong-duong', ('Hoa hướng dương', 'bo-hoa-huong-duong', [])),
    ('hoa-sinh-nhat', ('Hoa sinh nhật', 'hoa-sinh-nhat', ['sinh-nhat'])),
    ('hoa-valentine', ('Hoa Valentine', 'hoa-14-2', ['14-2'])),
    ('hoa-8-3', ('Hoa 8-3', 'hoa-8-3-20-10', ['8-3'])),
    ('hoa-20-10', ('Hoa 20-10', 'hoa-8-3-20-10', ['20-10'])),
    ('hoa-20-11', ('Hoa 20-11', 'hoa-20-11', ['20-11'])),
    ('hoa-tang-le', ('Hoa tang lễ', 'hoa-vieng-cung-le', ['chia-buon'])),
    ('hoa-khai-truong', ('Hoa khai trương', 'hoa-hon-hop', ['khai-truong'])),
    ('lan-ho-diep', ('Lan hồ điệp', 'hoa-hon-hop', [])),
])
fc = json.load(open(os.path.join(PUB, 'hoa-tuoi', 'flowercorner_9_danh_muc.json'), encoding='utf-8'))
flowers = OrderedDict()
for folder, (key, sub, occ) in HOA_FOLDERS.items():
    info = {p['id']: p for p in fc[key]['products']}
    for f in sorted(os.listdir(os.path.join(PUB, 'hoa-tuoi', folder))):
        m = re.match(r'(\d+)_', f)
        if not m or int(m.group(1)) not in info:
            continue
        pid = int(m.group(1))
        src = info[pid]
        if pid not in flowers:
            flowers[pid] = {
                'name': src['name'] if src['name'][0].isupper() else src['name'].capitalize(),
                'price': num(src['price']), 'oldPrice': num(src.get('old_price')),
                'images': [url('hoa-tuoi', folder, f)], 'group': 'hoa-tuoi', 'subs': [],
                'occasions': occasions_from(src['name'] + ' ' + (src.get('description') or '')),
                'description': src.get('description') or '', 'kind': src.get('category'),
                'vietnam': True,
            }
        p = flowers[pid]
        if sub not in p['subs']:
            p['subs'].append(sub)
        p['occasions'] += occ
for pid, p in flowers.items():
    p['id'] = slugify(p['name']) + f'-{pid}'
    add(p)

HOA_ROOT = {
    'sac_tim_yeu_thuong': 'Sắc Tím Yêu Thương', 'sac_do_cat_tuong': 'Sắc Đỏ Cát Tường',
    'sac_hong_phan_nu': 'Sắc Hồng Phấn Nụ', 'tuyet_trang_tinh_anh': 'Tuyết Trắng Tinh Anh',
    'bach_ngoc_thinh_vuong': 'Bạch Ngọc Thịnh Vượng', 'vu_dieu_xanh___do': 'Vũ Điệu Xanh Đỏ',
    'nang_ban_mai': 'Nắng Ban Mai', 'hoang_kim_thinh_vuong': 'Hoàng Kim Thịnh Vượng',
    'sac_hong_hoang_gia': 'Sắc Hồng Hoàng Gia', 'sac_vang_thinh_vuong': 'Sắc Vàng Thịnh Vượng',
    'thinh_vuong_nhu_y': 'Thịnh Vượng Như Ý', 'vu_dieu_bien___sac_do': 'Vũ Điệu Biển Sắc Đỏ',
    'anh_nang_ngot_ngao': 'Ánh Nắng Ngọt Ngào',
}
root_imgs = {}
for f in sorted(os.listdir(os.path.join(PUB, 'hoa-tuoi'))):
    m = re.match(r'imgi_\d+_(.+?)(__2_)?_[0-9a-f]{32}_medium', f)
    if m and m.group(1) in HOA_ROOT:
        root_imgs.setdefault(m.group(1), []).append(url('hoa-tuoi', f))
for key, name in HOA_ROOT.items():
    if key in root_imgs:
        add({'name': f'Bình hoa {name}', 'price': None, 'images': sorted(root_imgs[key], key=len),
             'group': 'hoa-tuoi', 'subs': ['hoa-hon-hop'],
             'occasions': ['khai-truong'] if 'thinh vuong' in key.replace('_', ' ') else [],
             'description': 'Bình hoa tươi cắm theo tông màu, hợp trang trí phòng khách, quầy lễ tân hoặc làm quà chúc mừng.',
             'vietnam': True})

# ---------- 2. Trái cây tươi ----------
ws = openpyxl.load_workbook(os.path.join(PUB, 'trai-cay-tuoi', 'price_des_name.xlsx'), read_only=True).active
rows = list(ws.iter_rows(values_only=True))  # rows[n-1] <-> dong-n

TN_SUB = {'Xoài cát Cần Giờ': 'xoai', 'Chuối': 'chuoi', 'Cà chua': 'ca-chua', 'Măng cụt': 'mang-cut',
          'Bưởi': 'buoi', 'Cam': 'cam', 'Quýt': 'quyt', 'Nhãn': 'nhan', 'Thanh long': 'thanh-long',
          'Chà là tươi': 'cha-la', 'Mận': 'man', 'Hồng': 'hong'}
NK_SUB = {'Táo Envy': 'tao-envy', 'Quýt': 'quyt', 'Nho': 'nho', 'Kiwi': 'kiwi'}
HOA_WORD = re.compile(r'\bhoa\b(?! quả)', re.I)


def fruit_sub(folder, muc, name, note, dong):
    n = name.lower()
    if folder == 'trong-nuoc':
        return TN_SUB.get(muc, 'khac')
    if folder == 'nhap-khau':
        if muc in NK_SUB:
            return NK_SUB[muc]
        for word, s in (('envy', 'tao-envy'), ('kiwi', 'kiwi'), ('quýt', 'quyt'), ('nho ', 'nho')):
            if word in n + ' ':
                return s
        return 'khac'
    combo = muc in ('Kết hợp hoa + trái cây', 'Hoa hỗn hợp', 'Trái cây kết hợp hoa') \
        or 'kèm hoa' in (note or '').lower() or bool(HOA_WORD.search(name))
    if folder == 'mam-cung-le':
        # mâm 139, 141: ảnh có hoa tươi cắm cùng trái cây
        return 'trai-cay-hoa' if combo or dong in (139, 141) else 'trai-cay'
    return 'ket-hop' if combo else 'trai-cay'


for folder in ('trong-nuoc', 'nhap-khau', 'mam-cung-le', 'qua-tang'):
    for f in sorted(os.listdir(os.path.join(PUB, 'trai-cay-tuoi', folder))):
        m = re.match(r'dong-(\d+)_(.+)\.\w+$', f)
        if not m:
            continue
        r = rows[int(m.group(1)) - 1]
        group_col, muc, name, price, old, note, _link, desc = r[:8]
        occ = occasions_from(name)
        if muc == 'Hoa 8/3; 20/10' and not occ:
            occ = ['8-3', '20-10']
        if muc == 'Hoa chúc mừng sinh nhật':
            occ.append('sinh-nhat')
        if muc == 'Hoa viếng, cúng lễ':
            occ.append('chia-buon')
        if folder == 'mam-cung-le' and not occ:
            occ.append('cung-gio')
        add({'name': name, 'price': num(price), 'oldPrice': num(old),
             'images': [url('trai-cay-tuoi', folder, f)], 'group': 'trai-cay-tuoi',
             'subs': [folder, f'{folder}--{fruit_sub(folder, muc, name, note, int(m.group(1)))}'],
             'occasions': occ, 'description': desc or '',
             'vietnam': folder == 'trong-nuoc'})

SOIBIEN = [
    ('xoai-cat-chu-cao-lanh.png', 'Xoài cát chu Cao Lãnh', 'xoai'),
    ('buoi-da-xanh.png', 'Bưởi da xanh', 'buoi'),
    ('buoi-da-xanh-huu-co-usda.png', 'Bưởi da xanh hữu cơ USDA', 'buoi'),
    ('buoi-dien.png', 'Bưởi Diễn', 'buoi'),
    ('chuoi-tieu-hong.jpg', 'Chuối tiêu hồng', 'chuoi'),
    ('thanh-long-ruot-do.png', 'Thanh long ruột đỏ', 'thanh-long'),
    ('quyt-duong-1.png', 'Quýt đường', 'quyt'),
    ('roi-an-phuoc-man-hong-dao.png', 'Roi An Phước (mận hồng đào)', 'man'),
    ('oi-le-di-trach.jpg', 'Ổi lê Di Trạch', 'khac'),
    ('mit-cat-mieng-viet-hung.png', 'Mít cắt miếng Việt Hưng', 'khac'),
    ('dua-hau-khong-hat.png', 'Dưa hấu không hạt', 'khac'),
    ('dua-hau-co-hat.png', 'Dưa hấu có hạt', 'khac'),
]
for f, name, sub in SOIBIEN:
    imgs = [url('trai-cay-tuoi', 'trong-nuoc', f)]
    if f == 'quyt-duong-1.png':
        imgs.append(url('trai-cay-tuoi', 'trong-nuoc', 'quyt-duong-2.jpg'))
    add({'name': name, 'price': None, 'images': imgs, 'group': 'trai-cay-tuoi',
         'subs': ['trong-nuoc', f'trong-nuoc--{sub}'], 'occasions': [],
         'description': f'{name} tuyển chọn từ vườn trong nước, giao trong ngày tại TP.HCM. Giá thay đổi theo mùa vụ, shop báo giá khi xác nhận đơn.',
         'vietnam': True})

# ---------- 3. Thực phẩm dinh dưỡng ----------
SHORT_NAME = {
    'ca-phe-bazan-coffee-47-1kg': 'Cà phê rang xay nguyên chất Bazan Coffee 47 – 1kg',
    'bot-cacao-dak-lak-cao-food': 'Bột cacao Đắk Lắk nguyên chất CAO Food',
    'tra-hoa-sam-kho-han-quoc-500g': 'Trà hoa sâm khô Hàn Quốc 500g',
    'bot-gao-lut-linh-chi-gorino': 'Bột gạo lứt linh chi Gorino (hộp 15 gói)',
    'hat-dieu-rang-muoi-bazan': 'Hạt điều rang muối Bazan nguyên hạt',
    'banh-biscotti-mixed-nuts-mamafood': 'Bánh Biscotti Mixed Nuts Mamafood 150g',
    'trai-cay-say-deo-mix-12-loai-ximafarm': 'Trái cây sấy dẻo mix 12 loại Ximafarm',
    'xoai-say-deo-mamafood-180g': 'Xoài sấy dẻo Mamafood 180g',
    'hop-qua-moc-huong-son-5-loai-mut-saffron': 'Hộp quà Mộc Hương Sơn – 5 loại mứt saffron',
    'hop-qua-tao-do-say-mut-gung-saffron': 'Hộp quà táo đỏ sấy & mứt gừng saffron',
    'kho-bo-thao-moc-quang-hien-100g': 'Khô bò thảo mộc Quang Hiển hũ 100g',
    'kho-bo-nguyen-ban-quang-hien-100g': 'Khô bò nguyên bản Quang Hiển hũ 100g',
    'kho-heo-chay-toi-yumi': 'Khô heo cháy tỏi Yumi',
    'combo-sk-food-com-chay-kho-ga-da-heo-rong-bien': 'Combo 3 hộp SK Food: rong biển, da heo, cơm cháy khô gà',
    'nuoc-toi-den-hansusam-30-goi': 'Nước tỏi đen Hansusam – hộp 30 gói',
    'toi-den-hvqy-500g': 'Tỏi đen HVQY 500g – Học viện Quân y',
    'yen-chung-nhan-sam-hvnest-6-hu': 'Yến chưng nhân sâm HVNEST – combo 6 hũ',
    'mat-ong-khoai-honey-rung-500ml': 'Mật ong rừng Tây Nguyên Khoái Honey 500ml',
    'nhang-nu-tram-huong-nguyen-chat': 'Nhang nụ trầm hương nguyên chất',
    'hop-nu-tram-huong-tue-nhien': 'Hộp nụ trầm hương Tuệ Nhiên',
    'tinh-dau-tram-hue-hong-tam-100ml': 'Tinh dầu tràm Huế Hồng Tâm 100ml',
    'tinh-dau-sa-chanh-cam-eva-oil-20ml': 'Tinh dầu sả chanh / cam Eva Oil 20ml',
    'bot-ngu-coc-5-thu-dau-vitapro-500g': 'Bột ngũ cốc 5 thứ đậu Vitapro 500g',
    'ca-sot-ca-ktc-food-combo-9-lon': 'Cá sốt cà KTC Food – combo 9 lon',
    'hong-sam-tra-thao-moc-500g': 'Trà thảo mộc Hồng Sâm túi 500g',
    'kho-muc-rim-cat-tien-250g': 'Khô mực rim Cát Tiên hũ 250g',
    'ca-danh-rim-250g': 'Cá dảnh rim hũ 250g',
    'muc-rim-nha-lam-250g': 'Mực rim nhà làm hũ 250g',
}
tp = json.load(open(os.path.join(PUB, 'thuc-pham-dinh-duong', 'products_1.json'), encoding='utf-8'))
for dm in tp['danh_muc']:
    folder = os.path.join(PUB, 'thuc-pham-dinh-duong', dm['slug'])
    files = sorted(os.listdir(folder)) if os.path.isdir(folder) else []
    for s in dm['san_pham']:
        imgs = [url('thuc-pham-dinh-duong', dm['slug'], f) for f in files
                if f.startswith(s['id'] + '_') and f.lower().endswith(IMG_EXT)]
        if not imgs:
            continue
        name = SHORT_NAME.get(s['id']) or re.split(r'\s+[-–]\s+', s['name'])[0]
        add({'id': s['id'], 'name': name, 'price': num(s['price']), 'oldPrice': num(s.get('original_price')),
             'images': imgs, 'group': 'thuc-pham-dinh-duong', 'subs': [dm['slug']],
             'occasions': occasions_from(s['name']), 'description': s.get('description') or '',
             'brand': s.get('brand'), 'origin': s.get('origin'), 'packaging': s.get('packaging'),
             'vietnam': 'Việt Nam' in (s.get('origin') or ''), 'ocop': False})

# ---------- 4. Cây xanh phong thủy ----------
def attributions(item, folder):
    return [{'file': url(folder, os.path.basename(a['file'])), 'author': a['tac_gia'],
             'license': a['giay_phep'], 'source': a['nguon']} for a in item.get('nguon_anh', [])]


cx = json.load(open(os.path.join(PUB, 'cay-xanh-phong-thuy', 'cay_phong_thuy.json'), encoding='utf-8'))
for s in cx['san_pham']:
    imgs = [url('cay-xanh-phong-thuy', os.path.basename(a)) for a in s['anh']]
    sub = slugify(s['ten'].replace('Cây ', '').replace('Chậu ', ''))
    occ = occasions_from(s['mo_ta']) or ['khai-truong', 'tan-gia']
    common = {'images': imgs, 'group': 'cay-xanh-phong-thuy', 'subs': [sub], 'occasions': occ,
              'attribution': attributions(s, 'cay-xanh-phong-thuy'), 'vietnam': True}
    add({**common, 'name': s['ten'], 'price': num(s['gia']), 'oldPrice': num(s.get('gia_goc')),
         'description': s['mo_ta'], 'size': s.get('kich_thuoc'), 'priceNote': s.get('ghi_chu_gia')})
    for v in s.get('bien_the', []):
        add({**common, 'name': v['ten'], 'price': num(v['gia']), 'oldPrice': num(v.get('gia_goc')),
             'description': s['mo_ta'], 'size': v.get('kich_thuoc'), 'priceNote': v.get('ghi_chu_gia')})
add({'name': 'Giỏ quà cây xanh Tứ Quý Vượng Phát', 'price': None,
     'images': [url('cay-xanh-phong-thuy', 'imgi_276_gio_qua_cay_xanh_tu_quy_vuong_phat_3__32bd6fe89ee64591975eea913113fdf6_medium.jpg')],
     'group': 'cay-xanh-phong-thuy', 'subs': [], 'occasions': ['khai-truong', 'sinh-nhat', 'tan-gia'],
     'description': 'Giỏ mây phối cây xanh và lan, kèm bảng chúc mừng — món quà mang sinh khí cho dịp khai trương, sinh nhật, tân gia.',
     'vietnam': True})

# ---------- 5. Phân bón, giá thể, chậu, đất trồng ----------
pb = json.load(open(os.path.join(PUB, 'phan-bon-gia-the-chau-dat', 'phan_bon_gia_the_chau_dat.json'), encoding='utf-8'))
for s in pb['san_pham']:
    add({'name': s['ten'], 'price': num(s['gia']), 'images': [url('phan-bon-gia-the-chau-dat', os.path.basename(a)) for a in s['anh']],
         'group': 'phan-bon-gia-the-chau-dat', 'subs': [slugify(s['nhom'])], 'occasions': [],
         'description': s['mo_ta'], 'packaging': s.get('quy_cach'), 'priceNote': s.get('ghi_chu_gia'),
         'attribution': attributions(s, 'phan-bon-gia-the-chau-dat'), 'vietnam': 'Australia' not in (s.get('quy_cach') or '')})

# ---------- 6. Khác ----------
add({'name': 'Bộ đồ cúng mùng 3 (giấy tiền vàng mã)', 'price': None,
     'images': [url('khac', 'imgi_243_bo_cung_mung_3_004e9e6dc9bb4bc2826f86a844591af7_compact.png')],
     'group': 'khac', 'subs': ['vat-dung-tho-cung'], 'occasions': ['cung-gio'],
     'description': 'Bộ đồ cúng soạn sẵn cho ngày mùng 3, mùng 1 và rằm. Liên hệ shop để chọn bộ phù hợp với nghi lễ gia đình.',
     'vietnam': True})
# Sản phẩm nhà Ngọc An — ảnh trong public/san-pham-nha-ngoc-an (tên file → sản phẩm)
NHA_NGOC_AN = [
    ('nuoc-ep-cam.jpg', 'Nước ép cam', 'Nước cam vắt từ cam tươi, uống ngay trong ngày.'),
    ('nuoc-ep-ca-rot.jpg', 'Nước ép cà rốt', 'Nước ép cà rốt tươi, vị ngọt tự nhiên.'),
    ('nuoc-ep-dua-hau.jpg', 'Nước ép dưa hấu', 'Nước ép dưa hấu mát lạnh, giải nhiệt ngày nắng.'),
    ('sinh-to-bo.jpg', 'Sinh tố bơ', 'Sinh tố bơ sánh mịn, béo nhẹ.'),
    ('sinh-to-dau.jpg', 'Sinh tố dâu', 'Sinh tố dâu tây chua ngọt, xay cùng sữa chua.'),
    ('sinh-to-xoai.jpg', 'Sinh tố xoài', 'Sinh tố xoài chín thơm, vị ngọt đậm.'),
    ('acai-bowl.jpg', 'Acai bowl', 'Acai xay mịn, phủ dâu tây, chuối, việt quất.'),
    ('smoothie-bowl.jpg', 'Smoothie bowl trái cây', 'Smoothie trái cây xay đặc, phủ trái cây tươi và hạt.'),
    ('bowl-sua-chua-granola.jpg', 'Sữa chua granola trái cây', 'Sữa chua xếp lớp cùng granola, dâu tây và việt quất.'),
    ('yaourt-nha-lam.jpg', 'Yaourt nhà làm', 'Sữa chua ủ thủ công, đóng hũ thủy tinh, ít ngọt.'),
    ('sua-chua-xoai.jpg', 'Sữa chua xoài', 'Sữa chua mịn phủ lớp xoài chín.'),
    ('sua-chua-nep-cam.jpg', 'Sữa chua nếp cẩm', 'Sữa chua ăn cùng nếp cẩm dẻo thơm.'),
    ('banh-bo-hap.jpg', 'Bánh bò hấp', 'Bánh bò hấp lá dứa và bánh bò trắng, mềm xốp, ăn kèm muối mè.'),
    ('banh-bo-nuong-la-dua.jpg', 'Bánh bò nướng lá dứa', 'Bánh bò nướng vỏ vàng giòn, ruột xanh lá dứa rễ tre.'),
    ('banh-bo-thot-not.jpg', 'Bánh bò thốt nốt', 'Bánh bò thốt nốt nhiều màu, ngọt dịu mùi đường thốt nốt.'),
]
for fname, name, desc in NHA_NGOC_AN:
    if not os.path.exists(os.path.join(PUB, 'san-pham-nha-ngoc-an', fname)):
        print('THIẾU ẢNH', fname); continue
    add({'name': name, 'price': None, 'images': [url('san-pham-nha-ngoc-an', fname)], 'group': 'khac',
         'subs': ['nha-ngoc-an'], 'occasions': [], 'description': desc + ' Làm mới mỗi ngày, đặt trước qua Zalo.',
         'vietnam': True})

os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(products, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

from collections import Counter
print(len(products), 'products')
for k, v in sorted(Counter((p['group'], s) for p in products for s in (p['subs'] or ['-'])).items()):
    print(f'{v:4d}', *k)
print('no price', sum(p['price'] is None for p in products))
