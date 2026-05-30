import { FileText, PenTool, Mic, AlertCircle, BookA, BookOpen, Layers, Headphones } from "lucide-react";

export const studyAbroadFeatures = [
  { to: "/student/tocfl", icon: FileText, bg: "bg-blue-50", text: "text-blue-600", label: "Luyện thi TOCFL" },
  { to: "/student/study-plan", icon: PenTool, bg: "bg-indigo-50", text: "text-indigo-600", label: "Kế hoạch học tập" },
  { to: "/student/interview", icon: Mic, bg: "bg-orange-50", text: "text-orange-600", label: "Luyện phỏng vấn" },
  { to: "/student/weak-words", icon: AlertCircle, bg: "bg-red-50", text: "text-red-600", label: "Từ vựng cần ôn" },
  { to: "/student/dictionary", icon: BookA, bg: "bg-teal-50", text: "text-teal-600", label: "Từ điển từ vựng" },
  { to: "/student/grammar", icon: BookOpen, bg: "bg-purple-50", text: "text-purple-600", label: "Ngữ pháp" },
  { to: "/student/flashcards", icon: Layers, bg: "bg-green-50", text: "text-green-600", label: "Flashcard" },
  { to: "/student/listening", icon: Headphones, bg: "bg-amber-50", text: "text-amber-600", label: "Luyện nghe" }
];

