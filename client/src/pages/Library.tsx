import { useState } from "react";
import { PDFCard } from "@/components/PDFCard";
import { Search, Filter, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

// Import generated images
import cover1 from "@assets/generated_images/geometric_islamic_pattern_book_cover_blue_gold.png";
import cover2 from "@assets/generated_images/abstract_modern_teal_white_book_cover.png";
import cover3 from "@assets/generated_images/vintage_texture_history_book_cover_warm.png";
import cover4 from "@assets/generated_images/artistic_watercolor_literature_book_cover_pastel.png";

const MOCK_PDFS = [
  {
    id: 1,
    title: "مقدمة في الذكاء الاصطناعي",
    author: "د. أحمد المنصور",
    cover: cover2,
    size: "2.4 MB",
    date: "15/12/2025",
    category: "تكنولوجيا"
  },
  {
    id: 2,
    title: "تاريخ الأندلس المصور",
    author: "طارق السويدان",
    cover: cover1,
    size: "15.8 MB",
    date: "12/12/2025",
    category: "تاريخ"
  },
  {
    id: 3,
    title: "الأدب العربي المعاصر",
    author: "نجيب محفوظ",
    cover: cover4,
    size: "5.1 MB",
    date: "10/12/2025",
    category: "أدب"
  },
  {
    id: 4,
    title: "أساسيات الفيزياء الحديثة",
    author: "د. مصطفى محمود",
    cover: cover3,
    size: "8.3 MB",
    date: "08/12/2025",
    category: "علوم"
  },
  {
    id: 5,
    title: "تصميم واجهات المستخدم",
    author: "سارة العلي",
    cover: cover2,
    size: "12.5 MB",
    date: "05/12/2025",
    category: "تصميم"
  },
  {
    id: 6,
    title: "رحلة ابن بطوطة",
    author: "ابن بطوطة",
    cover: cover3,
    size: "22.1 MB",
    date: "01/12/2025",
    category: "تاريخ"
  },
  {
    id: 7,
    title: "البرمجة بلغة بايثون",
    author: "محمد الشمري",
    cover: cover1,
    size: "4.2 MB",
    date: "28/11/2025",
    category: "تكنولوجيا"
  },
  {
    id: 8,
    title: "فن الرواية",
    author: "ميلان كونديرا",
    cover: cover4,
    size: "3.7 MB",
    date: "25/11/2025",
    category: "أدب"
  }
];

const CATEGORIES = ["الكل", "تكنولوجيا", "تاريخ", "أدب", "علوم", "تصميم"];

export default function Library() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const filteredPDFs = MOCK_PDFS.filter((pdf) => {
    const matchesSearch = pdf.title.includes(searchTerm) || pdf.author.includes(searchTerm);
    const matchesCategory = selectedCategory === "الكل" || pdf.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2.5 rounded-xl">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold font-heading text-foreground">المكتبة الرقمية</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-6 text-sm font-medium">
              <a href="#" className="text-foreground hover:text-primary transition-colors">الرئيسية</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">الأقسام</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">الأكثر قراءة</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">اتصل بنا</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Search and Filter Section */}
        <section className="mb-12">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-4xl font-bold font-heading mb-4 text-foreground">ابحث عن كتابك المفضل</h2>
            <p className="text-muted-foreground text-lg">آلاف الكتب والمراجع الإلكترونية بين يديك</p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto bg-card p-2 rounded-2xl shadow-sm border border-border">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="ابحث عن عنوان الكتاب أو اسم المؤلف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 bg-transparent border-none focus:outline-none focus:ring-0 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-2 border-r border-border pr-4 pl-2 overflow-x-auto">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              <div className="flex gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Grid Section */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredPDFs.map((pdf) => (
            <PDFCard
              key={pdf.id}
              title={pdf.title}
              author={pdf.author}
              coverUrl={pdf.cover}
              size={pdf.size}
              date={pdf.date}
            />
          ))}
        </motion.div>

        {filteredPDFs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">لا توجد نتائج مطابقة لبحثك</p>
          </div>
        )}
      </main>
      
      <footer className="border-t border-border mt-20 py-8 bg-card">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2025 المكتبة الرقمية. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
