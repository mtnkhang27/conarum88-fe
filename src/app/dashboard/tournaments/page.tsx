// // app/dashboard/nations/page.tsx
// 'use client';

// import { useEffect, useState } from 'react';
// import { useNationsStore, Nation } from '@/store/nationsStore';

// export default function NationsDashboard() {
//   const { nations, loading, error, fetchNations, createNation, updateNation, deleteNation } = useNationsStore();
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingNation, setEditingNation] = useState<Nation | null>(null);
//   const [formData, setFormData] = useState({ name: '', isoCode: '', region: '' });

//   useEffect(() => {
//     fetchNations();
//   }, [fetchNations]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       if (editingNation) {
//         await updateNation(editingNation.ID, formData);
//       } else {
//         await createNation(formData);
//       }
//       setIsModalOpen(false);
//       setEditingNation(null);
//       setFormData({ name: '', isoCode: '', region: '' });
//     } catch (err) {
//       console.error('Error saving nation:', err);
//     }
//   };

//   const handleEdit = (nation: Nation) => {
//     setEditingNation(nation);
//     setFormData({ 
//       name: nation.name, 
//       isoCode: nation.isoCode, 
//       region: nation.region || '' 
//     });
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (id: string) => {
//     if (confirm('Bạn có chắc chắn muốn xóa quốc gia này?')) {
//       await deleteNation(id);
//     }
//   };

//   const handleAdd = () => {
//     setEditingNation(null);
//     setFormData({ name: '', isoCode: '', region: '' });
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingNation(null);
//     setFormData({ name: '', isoCode: '', region: '' });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Quản lý Quốc gia</h1>
//             <p className="text-gray-600 mt-1">Quản lý danh sách các quốc gia trong hệ thống</p>
//           </div>
//           <button
//             onClick={handleAdd}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm"
//           >
//             + Thêm Quốc gia
//           </button>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
//             <div className="flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//               </svg>
//               {error}
//             </div>
//           </div>
//         )}

//         {/* Stats Card */}
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//           <div className="flex items-center">
//             <div className="bg-blue-100 rounded-lg p-3">
//               <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
//               </svg>
//             </div>
//             <div className="ml-4">
//               <p className="text-sm text-gray-600">Tổng số quốc gia</p>
//               <p className="text-2xl font-bold text-gray-900">{nations.length}</p>
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                   Mã ISO
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                   Tên Quốc gia
//                 </th>
//                 <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                   Khu vực
//                 </th>
//                 <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
//                   Thao tác
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {loading ? (
//                 <tr>
//                   <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
//                     <div className="flex justify-center items-center">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//                       <span className="ml-3">Đang tải dữ liệu...</span>
//                     </div>
//                   </td>
//                 </tr>
//               ) : nations.length === 0 ? (
//                 <tr>
//                   <td colSpan={4} className="px-6 py-12 text-center">
//                     <div className="flex flex-col items-center">
//                       <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
//                       </svg>
//                       <p className="text-gray-500 text-lg">Chưa có quốc gia nào</p>
//                       <p className="text-gray-400 text-sm mt-1">Hãy thêm quốc gia đầu tiên!</p>
//                     </div>
//                   </td>
//                 </tr>
//               ) : (
//                 nations.map((nation) => (
//                   <tr key={nation.ID} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-100 text-blue-800">
//                         {nation.isoCode}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm font-medium text-gray-900">{nation.name}</span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="text-sm text-gray-600">{nation.region || '-'}</span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                       <button
//                         onClick={() => handleEdit(nation)}
//                         className="inline-flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors mr-2"
//                       >
//                         <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                         Sửa
//                       </button>
//                       <button
//                         onClick={() => handleDelete(nation.ID)}
//                         className="inline-flex items-center px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//                       >
//                         <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                         Xóa
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Modal */}
//         {isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
//               {/* Modal Header */}
//               <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
//                 <h2 className="text-xl font-bold text-gray-900">
//                   {editingNation ? 'Sửa Quốc gia' : 'Thêm Quốc gia Mới'}
//                 </h2>
//                 <button
//                   onClick={closeModal}
//                   className="text-gray-400 hover:text-gray-600 transition-colors"
//                 >
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>

//               {/* Modal Body */}
//               <form onSubmit={handleSubmit} className="p-6">
//                 <div className="space-y-5">
//                   {/* Tên Quốc gia */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Tên Quốc gia <span className="text-red-500">*</span>
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={200}
//                       value={formData.name}
//                       onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                       className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                       placeholder="Việt Nam"
//                     />
//                   </div>

//                   {/* Mã ISO */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Mã ISO <span className="text-red-500">*</span>
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={8}
//                       value={formData.isoCode}
//                       onChange={(e) => setFormData({ ...formData, isoCode: e.target.value.toUpperCase() })}
//                       className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono uppercase"
//                       placeholder="VN"
//                     />
//                     <p className="mt-1 text-xs text-gray-500">Mã ISO quốc gia (VD: VN, USA, UK)</p>
//                   </div>

//                   {/* Khu vực */}
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Khu vực
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={100}
//                       value={formData.region}
//                       onChange={(e) => setFormData({ ...formData, region: e.target.value })}
//                       className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//                       placeholder="Đông Nam Á"
//                     />
//                     <p className="mt-1 text-xs text-gray-500">Khu vực địa lý (VD: Đông Nam Á, Châu Âu, ...)</p>
//                   </div>
//                 </div>

//                 {/* Modal Footer */}
//                 <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
//                   <button
//                     type="button"
//                     onClick={closeModal}
//                     className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//                   >
//                     Hủy
//                   </button>
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
//                   >
//                     {loading ? (
//                       <span className="flex items-center">
//                         <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
//                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                         </svg>
//                         Đang lưu...
//                       </span>
//                     ) : editingNation ? (
//                       'Cập nhật'
//                     ) : (
//                       'Thêm mới'
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }