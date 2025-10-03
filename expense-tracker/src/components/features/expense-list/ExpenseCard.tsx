'use client';

import { useState } from 'react';
import { Expense } from '@/lib/types';
import { formatCurrency } from '@/lib/utils/currency-utils';
import { formatExpenseDate } from '@/lib/utils/date-utils';
import { Card, Button, ConfirmDialog } from '@/components/ui';
import { deleteExpense } from '@/lib/actions/expense-actions';
import { StorageService } from '@/lib/services/storage-service';
import { Trash2 } from 'lucide-react';

interface ExpenseCardProps {
  expense: Expense;
  onDelete?: () => void;
}

export function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      // Validate with server action first
      const result = await deleteExpense(expense.id);
      if (result.success) {
        // Delete from localStorage
        const storage = new StorageService();
        storage.deleteExpense(expense.id);
        
        // Trigger parent refresh
        onDelete?.();
      } else {
        alert(result.error || 'Failed to delete expense');
      }
    } finally {
      setIsDeleting(false);
      setShowConfirm(false);
    }
  };

  return (
    <>
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {expense.category}
              </span>
              <span className="text-sm text-gray-500">
                {formatExpenseDate(expense.date)}
              </span>
            </div>
            
            {expense.description && (
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">
                {expense.description}
              </p>
            )}
            
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(expense.amount)}
            </p>
          </div>
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowConfirm(true)}
            disabled={isDeleting}
            className="shrink-0"
            aria-label="Delete expense"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />
    </>
  );
}
