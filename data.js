// بيانات المنتجات
const products = [
  {
    id: 1,
    name: 'سلة منسوجة يدوياً',
    price: 2200,
    was: 2800,
    vendor: 'موكشاراث فير',
    rating: '4.1',
    img: 'https://images.unsplash.com/photo-1584540047605-1b9b7598c60a?w=400&h=400&fit=crop',
    cat: 'pottery',
    desc: 'سلة منسوجة يدوياً بشكل جميل من آسام باستخدام تقنيات الخيزران التقليدية.'
  },
  {
    id: 2,
    name: 'مجوهرات لامباني القبلية',
    price: 5800,
    was: 7200,
    vendor: 'نقابة الحرفيين',
    rating: '4.5',
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
    cat: 'jewellery',
    desc: 'مجوهرات لامباني قبلية مصنوعة يدوياً مع تطريزات مرآة معقدة وألوان زاهية.'
  },
  {
    id: 3,
    name: 'ورق المعجون الكشميري',
    price: 3499,
    was: 4200,
    vendor: 'استوديو رياض',
    rating: '4.7',
    img: 'https://images.unsplash.com/photo-1594926059288-0b2c2ac2a2d9?w=400&h=400&fit=crop',
    cat: 'art',
    desc: 'علبة ورق معجون كشميرية فاخرة مرسومة يدوياً بزخارف زهرية.'
  },
  {
    id: 4,
    name: 'فن بيتشواي على طبق',
    price: 2200,
    was: 2600,
    vendor: 'استوديو راجاستان',
    rating: '4.0',
    img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop',
    cat: 'art',
    desc: 'فن بيتشواي التقليدي على طبق خزفي يصور مشاهد من حياة اللورد كريشنا.'
  },
  {
    id: 5,
    name: 'طقم خاسي أناركالي',
    price: 34500,
    was: 42000,
    vendor: 'الإسكندرية',
    rating: '4.8',
    img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop',
    cat: 'textiles',
    desc: 'طقم أناركالي مستوحى من خاسي مطرز يدوياً بتطريزات معقدة.'
  },
  {
    id: 6,
    name: 'حقيبة كلاتش مستديرة شيشة',
    price: 3000,
    was: 3500,
    vendor: 'بيت الحرف',
    rating: '4.2',
    img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop',
    cat: 'textiles',
    desc: 'حقيبة كلاتش مستديرة أنيقة مع تطريز مرآة شيشة تقليدي من كوتش.'
  },
  {
    id: 7,
    name: 'إناء خزف أزرق',
    price: 1800,
    was: 2200,
    vendor: 'حرف جايبور',
    rating: '4.6',
    img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=400&fit=crop',
    cat: 'pottery',
    desc: 'إناء خزف أزرق أيقوني من جايبور مع أنماط مغولية مرسومة يدوياً.'
  },
  {
    id: 8,
    name: 'صينية خشبية منحوتة',
    price: 4200,
    was: 5000,
    vendor: 'خشب سهارانبور',
    rating: '4.4',
    img: 'https://images.unsplash.com/photo-1445463688600-7d6aa27e0a65?w=400&h=400&fit=crop',
    cat: 'wood',
    desc: 'صينية خشب مانجو منحوتة يدوياً بزخارف زهرية معقدة من سهارانبور.'
  }
];

// بيانات التصنيفات
const categories = [
  { name: 'فخار', icon: '🏺', img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=300&h=300&fit=crop' },
  { name: 'مجوهرات', icon: '💎', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop' },
  { name: 'منسوجات', icon: '🧵', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=300&fit=crop' },
  { name: 'رسم', icon: '🎨', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=300&h=300&fit=crop' },
  { name: 'أعمال خشبية', icon: '🪵', img: 'https://images.unsplash.com/photo-1445463688600-7d6aa27e0a65?w=300&h=300&fit=crop' },
  { name: 'ديكور', icon: '🏠', img: 'https://images.unsplash.com/photo-1594926059288-0b2c2ac2a2d9?w=300&h=300&fit=crop' }
];

// الحرفيون المميزون
const featuredArtisans = [
  { name: 'راجيش ك.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop' },
  { name: 'أنيتا م.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop' },
  { name: 'رياض س.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop' }
];