import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  HelpCircle,
  Edit2,
  Trash2,
  Filter,
  X,
} from "lucide-react";
import { cn } from "../../../lib/utils";
import { tocflQuestionService } from "../../../services/tocflQuestionService";
import { TocflQuestion } from "../../../types/tocfl-dynamic";

function QuestionModal({
  question,
  onClose,
  onRefresh,
}: {
  question?: TocflQuestion | null;
  onClose: () => void;
  onRefresh: () => void;
}) {
  const [formData, setFormData] = useState<Partial<TocflQuestion>>(
    question || {
      band: "A",
      level: 1,
      skill: "reading",
      questionType: "single_choice",
      difficulty: "medium",
      questionText: "",
      options: [
        { key: "A", text: "" },
        { key: "B", text: "" },
        { key: "C", text: "" },
        { key: "D", text: "" },
      ],
      correctAnswer: "A",
      explanationVi: "",
    },
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (formData.id) {
        await tocflQuestionService.updateQuestion(formData.id, formData);
      } else {
        await tocflQuestionService.addQuestion(formData as Omit<TocflQuestion, 'id'>);
      }
      onRefresh();
      onClose();
    } catch (e) {
      alert("Lỗi: " + (e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl p-6 my-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">
            {formData.id ? "Sửa câu hỏi" : "Thêm câu hỏi mới"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Band</label>
              <select
                value={formData.band}
                onChange={(e) =>
                  setFormData({ ...formData, band: e.target.value as any })
                }
                className="w-full border p-2 rounded-xl"
              >
                <option value="A">Band A</option>
                <option value="B">Band B</option>
                <option value="C">Band C</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Level</label>
              <input
                type="number"
                min="1"
                max="6"
                value={formData.level}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    level: parseInt(e.target.value) as any,
                  })
                }
                className="w-full border p-2 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Kỹ năng
              </label>
              <select
                value={formData.skill}
                onChange={(e) =>
                  setFormData({ ...formData, skill: e.target.value as any })
                }
                className="w-full border p-2 rounded-xl"
              >
                <option value="listening">Nghe</option>
                <option value="vocabulary">Từ vựng</option>
                <option value="grammar">Ngữ pháp</option>
                <option value="reading">Đọc hiểu</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Câu hỏi (Question Text)
            </label>
            <textarea
              value={formData.questionText}
              onChange={(e) =>
                setFormData({ ...formData, questionText: e.target.value })
              }
              className="w-full border p-2 rounded-xl min-h-[80px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Các lựa chọn
            </label>
            <div className="space-y-2">
              {formData.options?.map((opt:any, i:number) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="font-bold">{opt.key}.</span>
                  <input
                    type="text"
                    value={opt.text}
                    onChange={(e) => {
                      const newOpts = [...(formData.options || [])];
                      newOpts[i] = { ...opt, text: e.target.value };
                      setFormData({ ...formData, options: newOpts });
                    }}
                    className="flex-1 border p-2 rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Đáp án đúng
              </label>
              <select
                value={formData.correctAnswer}
                onChange={(e) =>
                  setFormData({ ...formData, correctAnswer: e.target.value })
                }
                className="w-full border p-2 rounded-xl"
              >
                {formData.options?.map((o:any) => (
                  <option key={o.key} value={o.key}>
                    {o.key}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Giải thích (Tiếng Việt)
            </label>
            <textarea
              value={formData.explanationVi}
              onChange={(e) =>
                setFormData({ ...formData, explanationVi: e.target.value })
              }
              className="w-full border p-2 rounded-xl min-h-[80px]"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-medium"
          >
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Đang lưu..." : "Lưu câu hỏi"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminMockTests() {
  const [questions, setQuestions] = useState<TocflQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBand, setFilterBand] = useState<string>("ALL");

  // Pagination & modal
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const [editingQuestion, setEditingQuestion] = useState<
    TocflQuestion | null | undefined
  >(undefined);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const q = await tocflQuestionService.getAllQuestions();
      setQuestions(q);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (window.confirm("Bạn có chắc muốn xóa câu hỏi này khỏi ngân hàng?")) {
      await tocflQuestionService.deleteQuestionSoft(id);
      fetchQuestions();
    }
  };

  const handleSeedData = async () => {
    if (questions.length > 0) {
      if (!window.confirm("Ngân hàng câu hỏi đã có dữ liệu. Bạn có tiếp tục nhập? Điều này có thể gây trùng lặp dữ liệu lớn.")) return;
    } else {
      if (!window.confirm("Thao tác này sẽ đổ bộ dữ liệu mẫu. Bạn có chắc?")) return;
    }
    
    setLoading(true);
    try {
      const parts = [
        (await import("../../../data/tocflQuestionBankPart1")).tocflQuestionBankPart1,
        (await import("../../../data/tocflQuestionBankPart2")).tocflQuestionBankPart2,
        (await import("../../../data/tocflQuestionBankPart3")).tocflQuestionBankPart3,
        (await import("../../../data/tocflQuestionBankPart4")).tocflQuestionBankPart4,
        (await import("../../../data/tocflQuestionBankPart5")).tocflQuestionBankPart5,
        (await import("../../../data/tocflQuestionBankPart6")).tocflQuestionBankPart6,
        (await import("../../../data/tocflQuestionBankPart7")).tocflQuestionBankPart7,
        (await import("../../../data/tocflQuestionBankPart8")).tocflQuestionBankPart8,
        (await import("../../../data/tocflQuestionBankPart9")).tocflQuestionBankPart9,
        (await import("../../../data/tocflQuestionBankPart10")).tocflQuestionBankPart10,
        (await import("../../../data/tocflQuestionBankPart11")).tocflQuestionBankPart11,
        (await import("../../../data/tocflQuestionBankPart12")).tocflQuestionBankPart12,
      ];
      
      const allQuestions = parts.flat();

      // Firestore batch write supports up to 500 ops per batch
      const { db } = await import("../../../lib/firebase");
      const { writeBatch, collection, doc } = await import("firebase/firestore");

      const COL_NAME = 'tocflQuestions';
      let batch = writeBatch(db);
      let count = 0;

      for (const q of allQuestions) {
        const cleanedQ = { ...q, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        delete cleanedQ.id; // allow firestore to auto generate
        const docRef = doc(collection(db, COL_NAME));
        batch.set(docRef, cleanedQ);
        count++;

        if (count % 500 === 0) {
          await batch.commit();
          batch = writeBatch(db);
        }
      }
      
      if (count % 500 !== 0) {
        await batch.commit();
      }

      alert(`Nhập thành công ${count} câu hỏi dữ liệu mẫu lên Firestore!`);
      fetchQuestions();
    } catch (e) {
      console.error(e);
      alert("Lỗi nhập dữ liệu.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = questions.filter((q) => {
    if (filterBand !== "ALL" && q.band !== filterBand) return false;
    if (searchTerm) {
      return q.questionText.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">
            Ngân hàng câu hỏi TOCFL
          </h1>
          <p className="text-gray-500 font-medium">
            Quản lý câu hỏi để tạo đề thi động.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSeedData}
            className="px-4 py-2 border rounded-xl font-bold bg-white hover:bg-gray-50"
          >
            Seed Data Mẫu
          </button>
          <button
            onClick={() => setEditingQuestion(null)}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Thêm câu hỏi
          </button>
        </div>
      </header>

      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Tìm kiếm nội dung câu hỏi..."
            className="w-full pl-12 pr-4 py-3 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
          />
        </div>
        <div className="w-full sm:w-auto relative">
          <select
            value={filterBand}
            onChange={(e) => {
              setFilterBand(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full sm:w-48 px-4 py-3 border border-gray-100 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
          >
            <option value="ALL">Tất cả Band</option>
            <option value="A">Band A</option>
            <option value="B">Band B</option>
            <option value="C">Band C</option>
          </select>
          <Filter className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-gray-500">
          Đang tải ngân hàng câu hỏi...
        </div>
      ) : paginated.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-gray-100">
          <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">
            Không tìm thấy câu hỏi nào. Hãy thử Seed Data Mẫu.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-600">
                  <th className="p-4 whitespace-nowrap">Phân loại</th>
                  <th className="p-4 w-full">Nội dung câu hỏi</th>
                  <th className="p-4 text-center">Đáp án</th>
                  <th className="p-4 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((q:any) => (
                  <tr
                    key={q.id}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-1 rounded w-fit">
                          Band {q.band} - Lvl {q.level}
                        </span>
                        <span className="text-xs font-medium text-gray-500 uppercase">
                          {q.skill}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-gray-900 font-medium line-clamp-2">
                        {q.questionText}
                      </p>
                      <div className="text-xs text-gray-500 mt-1 flex gap-2">
                        {q.tags?.map((t:any) => (
                          <span
                            key={t}
                            className="bg-gray-100 px-1.5 py-0.5 rounded"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="w-6 h-6 inline-flex items-center justify-center bg-emerald-100 text-emerald-700 rounded-full font-bold text-xs">
                        {q.correctAnswer}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingQuestion(q)}
                          className="p-2 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(q.id)}
                          className="p-2 hover:bg-rose-100 rounded-lg text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="p-4 bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <span className="text-sm text-gray-500">
                Hiển thị {(currentPage - 1) * itemsPerPage + 1} -{" "}
                {Math.min(currentPage * itemsPerPage, filtered.length)} trong
                tổng {filtered.length} câu
              </span>
              <div className="flex gap-1">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="px-3 py-1 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 disabled:opacity-50 text-sm font-medium"
                >
                  Trước
                </button>
                <span className="px-3 py-1 bg-white border border-gray-200 text-blue-600 rounded-lg font-bold text-sm">
                  {currentPage}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="px-3 py-1 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 disabled:opacity-50 text-sm font-medium"
                >
                  Sau
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {editingQuestion !== undefined && (
        <QuestionModal
          question={editingQuestion}
          onClose={() => setEditingQuestion(undefined)}
          onRefresh={fetchQuestions}
        />
      )}
    </div>
  );
}
