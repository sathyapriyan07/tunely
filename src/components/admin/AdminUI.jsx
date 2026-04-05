import { useState } from 'react'
import { Pencil, Trash2, Plus, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function AdminTable({ columns, data = [], onEdit, onDelete, loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06]">
            {columns.map(col => (
              <th key={col.key} className="text-left py-3 px-5 text-[11px] font-semibold text-[#8e8e93] uppercase tracking-wider">
                {col.label}
              </th>
            ))}
            <th className="text-right py-3 px-5 text-[11px] font-semibold text-[#8e8e93] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-white/[0.04]">
                {columns.map(col => (
                  <td key={col.key} className="py-3.5 px-5">
                    <div className="skeleton h-3.5 w-28 rounded-full" />
                  </td>
                ))}
                <td className="py-3.5 px-5">
                  <div className="skeleton h-3.5 w-16 rounded-full ml-auto" />
                </td>
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="py-16 text-center text-[#48484a] text-sm">
                No items yet
              </td>
            </tr>
          ) : (
            data.map(row => (
              <tr key={row.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors duration-150">
                {columns.map(col => (
                  <td key={col.key} className="py-3.5 px-5 text-[#f2f2f7] text-[13px]">
                    {col.render ? col.render(row) : row[col.key] ?? '—'}
                  </td>
                ))}
                <td className="py-3.5 px-5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => onEdit(row)}
                      className="p-2 rounded-xl hover:bg-white/8 text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => onDelete(row.id)}
                      className="p-2 rounded-xl hover:bg-red-500/12 text-[#8e8e93] hover:text-red-400 transition-all duration-200"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export function AdminModal({ title, open, onClose, children }) {
  if (!open) return null
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="relative bg-[#161616] border border-white/[0.08] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto z-10 shadow-2xl"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
            <h2 className="font-semibold text-[#f2f2f7] text-[15px]">{title}</h2>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/8 hover:bg-white/14 text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200 flex items-center justify-center"
            >
              <X size={14} />
            </button>
          </div>
          <div className="p-5">{children}</div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export function AdminPageHeader({ title, onAdd }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-xl font-bold text-[#f2f2f7] tracking-tight">{title}</h1>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 px-4 py-2 bg-[#fa2d55] hover:bg-[#e0193f] text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-md shadow-[#fa2d55]/20"
      >
        <Plus size={15} />
        Add New
      </button>
    </div>
  )
}

export function FormField({ label, error, children }) {
  return (
    <div>
      <label className="text-xs font-medium text-[#8e8e93] mb-1.5 block">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  )
}

export function Input({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={`w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200 ${className}`}
    />
  )
}

export function Textarea({ className = '', ...props }) {
  return (
    <textarea
      {...props}
      className={`w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200 resize-none ${className}`}
    />
  )
}

export function Select({ className = '', children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm text-[#f2f2f7] focus:outline-none focus:border-[#fa2d55]/50 transition-all duration-200 ${className}`}
    >
      {children}
    </select>
  )
}

export function SubmitButton({ loading, label = 'Save', className = '' }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`w-full bg-[#fa2d55] hover:bg-[#e0193f] disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-[#fa2d55]/15 ${className}`}
    >
      {loading ? 'Saving…' : label}
    </button>
  )
}
