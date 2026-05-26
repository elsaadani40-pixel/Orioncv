'use client';

import { Draggable } from '@hello-pangea/dnd';
import { FiMenu, FiTrash2 } from 'react-icons/fi';

interface DraggableItemProps {
  id: string;
  index: number;
  children: React.ReactNode;
  onRemove?: () => void;
}

export function DraggableItem({ id, index, children, onRemove }: DraggableItemProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`bg-gray-50 p-3 rounded-xl border ${snapshot.isDragging ? 'border-primary shadow-lg' : 'border-gray-200'}`}
          role="listitem"
          aria-grabbed={snapshot.isDragging}
        >
          <div className="flex items-center justify-between mb-2">
            <span {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing" aria-label="اسحب لإعادة الترتيب" role="button" tabIndex={0}>
              <FiMenu className="text-gray-400" />
            </span>
            {onRemove && (
              <button onClick={onRemove} className="text-red-500 hover:text-red-700" aria-label="حذف العنصر">
                <FiTrash2 />
              </button>
            )}
          </div>
          {children}
        </div>
      )}
    </Draggable>
  );
}
