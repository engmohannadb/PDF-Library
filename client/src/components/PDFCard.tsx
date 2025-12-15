import { motion } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";

interface PDFCardProps {
  title: string;
  author: string;
  coverUrl: string;
  size: string;
  date: string;
}

export function PDFCard({ title, author, coverUrl, size, date }: PDFCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={coverUrl}
          alt={title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
          <button className="p-3 rounded-full bg-white/90 text-primary hover:bg-primary hover:text-white transition-colors transform hover:scale-110 shadow-lg" title="معاينة">
            <Eye className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-full bg-white/90 text-primary hover:bg-primary hover:text-white transition-colors transform hover:scale-110 shadow-lg" title="تحميل">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 text-right">
        <h3 className="text-lg font-bold font-heading text-foreground line-clamp-1 mb-1" title={title}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 font-medium">{author}</p>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/50 pt-3">
          <span className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {size}
          </span>
          <span>{date}</span>
        </div>
      </div>
    </motion.div>
  );
}
