import { useState } from 'react'
import { Pencil, Trash2, Plus, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function AdminTable({ columns, data = [], onEdit, onDelete, loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1a1a1a]">
            {columns.map(col => (
              <th key={col.key} className="text-left py-3 px-4 text-xs font-semibold text-[#a0a0a0] uppercase tracking-wider">
                {col.label}
              </th>
            ))}
            <th className="text-right py-3 px-4 text-xs font-semibold text-[#a0a0a0] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-[#1a1a1a]">
                {columns.map(col => (
                  <td key={col.key} className="py-3 px-4"><div className="skeleton h-4 w-24 rounded" /></td>
                ))}
                <td className="py-3 px-4"><div className="skeleton h-4 w-16 rounded ml-auto" /></td>
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr><td colSpan={columns.length + 1} className="py-12 text-center text-[#555] text-sm">No items yet</td></tr>
          ) : (
            data.map(row => (
              <tr key={row.id} className="border-b border-[#1a1a1a] hover:bg-[#111] transition-colors">
                {columns.map(col => (
                  <td key={col.key} className="py-3 px-4 text-[#f5f5f5]">
                    {col.render ? col.render(row) : row[col.key] ?? '—'}
                  </td>
                ))}
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onEdit(row)} className="p-1.5 rounded-lg hover:bg-[#1a1a1a] text-[#a0a0a0] hover:text-[#6366f1] transition-colors">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => onDelete(row.id)} className="p-1.5 rounded-lg hover:bg-[#1a1a1a] text-[#a0a0a0] hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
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
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-[#111] border border-[#1a1a1a] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto z-10"
        >
          <div className="flex items-center justify-between p-5 border-b border-[#1a1a1a]">
            <h2 className="font-semibold text-[#f5f5f5]">{title}</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#1a1a1a] text-[#a0a0a0] hover:text-white transition-colors">
              <X size={16} />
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
      <h1 className="text-xl font-bold text-[#f5f5f5]">{title}</h1>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 px-4 py-2 bg-[#6366f1] hover:bg-[#4f46e5] text-white text-sm font-medium rounded-xl transition-colors"
      >
        <Plus size={16} />
        Add New
      </button>
    </div>
  )
}

export function FormField({ label, error, children }) {
  return (
    <div>
      <label className="text-xs text-[#a0a0a0] mb-1.5 block">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  )
}

export function Input({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={`w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-sm text-[#f5f5f5] placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors ${className}`}
    />
  )
}

export function Textarea({ className = '', ...props }) {
  return (
    <textarea
      {...props}
      className={`w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-sm text-[#f5f5f5] placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors resize-none ${className}`}
    />
  )
}

export function Select({ className = '', children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-sm text-[#f5f5f5] focus:outline-none focus:border-[#6366f1] transition-colors ${className}`}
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
      className={`w-full bg-[#6366f1] hover:bg-[#4f46e5] disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors ${className}`}
    >
      {loading ? 'Saving...' : label}
    </button>
  )
}
